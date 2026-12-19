-- Only for the isolated test database. Never serve this export to students.
\if :{?audit_level}
\else
\set audit_level A1
\endif
SELECT json_build_array(a.id,p.id,l.id,u.order_index,l.order_index,l.slug,e.id,e.exercise_type,
 CASE WHEN e.exercise_type='listening_choice' THEN
 (SELECT jsonb_build_object('label',opt->>'text') FROM jsonb_array_elements(e.content->'options') opt
 WHERE opt->>'id'=e.correct_answer->>'selected_id') WHEN e.exercise_type='free_typing' THEN jsonb_build_object('key',e.correct_answer->>'expected_text') ELSE e.correct_answer END)
FROM languages a JOIN proficiency_levels p ON p.language_id=a.id
JOIN units u ON u.level_id=p.id JOIN lessons l ON l.unit_id=u.id JOIN exercises e ON e.lesson_id=l.id
WHERE a.code='en-us' AND p.code=:'audit_level' ORDER BY u.order_index,l.order_index,e.order_index;
