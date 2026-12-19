import argparse, json, secrets, itertools, os, sys
from collections import Counter
from pathlib import Path

parser = argparse.ArgumentParser()
parser.add_argument("--local-test-db", action="store_true", required=True)
parser.add_argument("--level", choices=["A1", "A2", "B1", "B2", "C1", "C2"], default="A1")
parser.add_argument("--pro", action="store_true")
parser.add_argument("--b1-pro", action="store_true", help=argparse.SUPPRESS)
args = parser.parse_args()
if args.b1_pro and args.level != "B1":
    parser.error("--b1-pro requires --level B1")
pro = args.pro or args.b1_pro
if pro and args.level not in {"B1", "B2", "C1", "C2"}:
    parser.error("--pro requires --level B1, B2, C1, or C2")
if args.level in {"B2", "C1", "C2"} and not pro:
    parser.error(f"--level {args.level} requires a local Pro fixture")

from playwright.sync_api import sync_playwright

rows = list(map(json.loads, sys.stdin))
lang, level = rows[0][:2]
beginner = args.level == "A1"
keys = {
    r[6]: " ".join(r[8]) if isinstance(r[8], list) else next(iter(r[8].values()))
    for r in rows
}


def answer(i):
    return dict(exercise_id=i, user_answer=keys[i], time_spent_seconds=8)


pw = sync_playwright().start()
api = pw.request.new_context(base_url="http://127.0.0.1:8098")
headers = {}


def call(path, data=None, deny=False):
    res = api.fetch(
        "/api/v1/" + path,
        headers=headers,
        method="POST" if data is not None else "GET",
        data=data,
    )
    if deny:
        print(path, res.status)
        assert res.status == deny
        return
    assert res.ok, (path, res.status, res.text()[:300])
    return res.json()["data"]


name = "qa" + secrets.token_hex(6)
if pro:
    auth = call(
        "auth/login",
        dict(email=os.environ["AUDIT_PRO_EMAIL"], password=os.environ["AUDIT_PRO_PASSWORD"]),
    )
else:
    auth = call(
        "auth/register",
        dict(
            name="QA English",
            username=name,
            email=name + "@example.org",
            password=secrets.token_urlsafe(20) + "Audit!",
        ),
    )
headers["Authorization"] = "Bearer " + auth["access_token"]
profile = call("users/me")
assert profile["subscription_tier"] == ("pro" if pro else "free")
print(profile["username"])
onboarding = call(
    "onboarding",
    dict(
        language_id=lang,
        daily_goal_minutes=15,
        initial_placement_type="zero_beginner" if beginner else "manual_select",
        manual_level_id=None if beginner else level,
    ),
)
assert onboarding["assigned_level"]["code"] == args.level
lessons = [list(g) for _, g in itertools.groupby(rows, key=lambda r: r[2])]
later_lesson = "exercises/lesson/" + lessons[5][0][2]
if pro:
    assert call(later_lesson)
else:
    call(later_lesson, deny=403)
questions = []
placement = call("onboarding/placement-questions/" + lang)["questions"] if beginner else []
for q in placement:
    questions.append(q)
expected_counts = {"A1": (212, 1921, 15), "A2": (71, 626, 0), "B1": (41, 336, 0), "B2": (41, 336, 0), "C1": (41, 336, 0), "C2": (41, 336, 0)}[args.level]
assert (len(lessons), len(rows), len(placement)) == expected_counts
starting_xp = onboarding["gamification_stats"]["xp"]
badge_xp = 0
xp = 0
for n, lesson in enumerate(lessons[1:-1] if beginner else lessons[:-1], 1):
    lid = lesson[0][2]
    qs = call("exercises/lesson/" + lid)
    assert len(qs) == len(lesson)
    assert [q["id"] for q in qs] == [r[6] for r in lesson]
    for q in qs:
        assert not q.get("correct_answer")
        if q["exercise_type"] == "fill_blank":
            assert "translation" not in q["content"]
        if q["exercise_type"] == "speaking_repeat":
            assert q["content"]["translation"]
            assert len(q["content"]["display_text"].split()) < 15
        questions.append(q)
        result = call("exercises/submit", answer(q["id"]))
        if n == 1 and q["order_index"] == 1:
            assert result.get("translation")
        assert result["is_correct"], (q["id"], keys[q["id"]], result)
    path = "curriculum/lessons/" + lid + "/complete"
    done = call(path, dict(score=100))
    assert (
        done["progress"]["is_completed"]
        and done["session_score"] == 100
        and done["gamification"]["streak"] == 1
    )
    xp += done["xp_earned"]
    badge_xp += sum(b["xp_reward"] for b in done.get("awarded_badges", []))
    assert done["gamification"]["xp"] == starting_xp + xp + badge_xp
    if n == 1:
        print(done["gamification"])
        call(path, dict(score=100), deny=400)
    if n % 7 == 0:
        print(n, xp)
        sys.stdout.flush()
exam = call("exams/start", dict(level_id=level))
qs = exam["questions"]
print("exam", len(qs))
assert Counter(q["exercise_type"] for q in qs) == {
    "fill_blank": 4,
    "listening_choice": 4,
    "sentence_builder": 2,
    "free_typing": 2,
    "speaking_repeat": 4,
}
for q in qs:
    questions.append(q)
result = call(
    "exams/submit",
    dict(
        level_id=level,
        session_id=exam["session"]["id"],
        answers=[answer(q["id"]) for q in qs],
    ),
)
print(result["attempt"]["score_percent"])
assert result["attempt"]["is_passed"] and result["attempt"]["score_percent"] == 100
profile = call("users/me")
exam_xp = sum(b["xp_reward"] for b in result.get("awarded_badges", []))
assert profile["xp"] == starting_xp + xp + badge_xp + exam_xp
assert profile["streak"] == 1
print("final XP:", profile["xp"])
assert len(qs) == 16 and len(questions) == len(rows)
enrollment = next(e for e in call("languages/enrollments") if e["language_id"] == lang)
next_level = {"A1": "A2", "A2": "B1", "B1": "B2" if pro else "B1", "B2": "C1", "C1": "C2", "C2": "C2"}
assert enrollment["current_level"]["code"] == next_level[args.level]
if args.level in {"B1", "B2", "C1"}:
    target = {"B1": "B2", "B2": "C1", "C1": "C2"}[args.level]
    levels = call("languages/" + lang)["levels"]
    target_id = next(item["id"] for item in levels if item["code"] == target)
    if pro:
        assert call("exams/questions/" + target_id)
    else:
        call("exams/questions/" + target_id, deny=403)
if args.level == "C2":
    certificate = result["certificate"]
    assert certificate["level_code"] == "C2" and certificate["percentage"] == 100
    persisted = call("exams/result/" + level)
    assert persisted["attempt"]["id"] == result["attempt"]["id"]
    assert persisted["attempt"]["is_passed"] and persisted["attempt"]["score_percent"] == 100
    assert persisted["certificate"]["certificate_id"] == certificate["certificate_id"]
    assert len(result["question_reviews"]) == 16 and not result.get("review_locked_count")
    call("exams/start", dict(level_id=level), deny=409)
    print("C2 certificate and saved result verified")
assert xp > 0
print("lesson XP:", xp, "badge XP:", badge_xp, "level:", enrollment["current_level"]["code"])
assert {q["id"] for q in questions} == set(keys)
api.dispose()

browser_keys = {r[6]: r[8] if isinstance(r[8], list) else keys[r[6]] for r in rows}
b = pw.chromium.launch(executable_path=os.environ.get("AUDIT_CHROMIUM", "/usr/bin/chromium"))
p = b.new_page(viewport={"width": 390, "height": 844})
p.route("https://**/*", lambda r: r.abort())
p.on("pageerror", lambda e: print("error", str(e)[:150]))
p.goto("http://127.0.0.1:5173/", wait_until="domcontentloaded")
p.wait_for_timeout(700)
p.evaluate(Path(__file__).with_name("render.js").read_text())
for i in range(0, len(questions), 100):
    p.evaluate(
        "pairs=>run(pairs)",
        [(q, browser_keys[q["id"]]) for q in questions[i : i + 100]],
    )
    print(min(i + 100, len(questions)), flush=True)
b.close()
pw.stop()
