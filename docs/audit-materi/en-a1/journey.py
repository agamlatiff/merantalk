import json, secrets, itertools, sys
from pathlib import Path

if sys.argv[1:] != ["--local-test-db"]:
    raise SystemExit("Use only against an isolated local database with --local-test-db")
from playwright.sync_api import sync_playwright

rows = list(map(json.loads, sys.stdin))
lang, level = rows[0][:2]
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
        assert 400 <= res.status < 500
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
call(
    "onboarding",
    dict(
        language_id=lang, daily_goal_minutes=15, initial_placement_type="zero_beginner"
    ),
)
lessons = [list(g) for _, g in itertools.groupby(rows, key=lambda r: r[2])]
call("exercises/lesson/" + lessons[5][0][2], deny=True)
questions = []
placement = call("onboarding/placement-questions/" + lang)["questions"]
for q in placement:
    questions.append(q)
assert len(lessons) == 212 and len(rows) == 1921 and len(placement) == 15
xp = 0
for n, lesson in enumerate(lessons[1:-1], 1):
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
    if n == 1:
        print(done["gamification"])
        call(path, dict(score=100), deny=True)
    if n % 7 == 0:
        print(n, xp)
        sys.stdout.flush()
exam = call("exams/start", dict(level_id=level))
qs = exam["questions"]
print("exam", len(qs))
assert sum(q["exercise_type"] == "free_typing" for q in qs) == 2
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
assert result["attempt"]["is_passed"]
print(done["gamification"]["xp"])
assert len(qs) == 16 and len(questions) == 1921
assert {q["id"] for q in questions} == set(keys)
api.dispose()

browser_keys = {r[6]: r[8] if isinstance(r[8], list) else keys[r[6]] for r in rows}
b = pw.chromium.launch(executable_path="/usr/bin/chromium")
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
