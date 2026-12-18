import argparse, json, secrets, itertools, os, sys
from collections import Counter
from pathlib import Path

parser = argparse.ArgumentParser()
parser.add_argument("--local-test-db", action="store_true", required=True)
parser.add_argument("--level", choices=["A1", "A2"], default="A1")
args = parser.parse_args()
from playwright.sync_api import sync_playwright

rows = list(map(json.loads, sys.stdin))
lang, level = rows[0][:2]
a2 = args.level == "A2"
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
auth = call(
    "auth/register",
    dict(
        name="QA English",
        username=name,
        email=name + "@example.org",
        password=secrets.token_urlsafe(20) + "A1!",
    ),
)
headers["Authorization"] = "Bearer " + auth["access_token"]
print(name)
onboarding = call(
    "onboarding",
    dict(
        language_id=lang,
        daily_goal_minutes=15,
        initial_placement_type="manual_select" if a2 else "zero_beginner",
        manual_level_id=level if a2 else None,
    ),
)
lessons = [list(g) for _, g in itertools.groupby(rows, key=lambda r: r[2])]
call("exercises/lesson/" + lessons[5][0][2], deny=403)
questions = []
placement = [] if a2 else call("onboarding/placement-questions/" + lang)["questions"]
for q in placement:
    questions.append(q)
expected_counts = (71, 626, 0) if a2 else (212, 1921, 15)
assert (len(lessons), len(rows), len(placement)) == expected_counts
starting_xp = onboarding["gamification_stats"]["xp"]
badge_xp = 0
xp = 0
for n, lesson in enumerate(lessons[:-1] if a2 else lessons[1:-1], 1):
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
assert enrollment["current_level"]["code"] == ("B1" if a2 else "A2")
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
