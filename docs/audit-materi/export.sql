BEGIN READ ONLY;
SELECT json_build_array('exercise',a.code,p.code,l.slug,e.order_index,e.id,e.exercise_type,e.prompt,e.content,e.correct_answer,e.explanation,e.acceptable_answers)
FROM languages a JOIN proficiency_levels p ON a.id=p.language_id JOIN units u ON u.level_id=p.id JOIN lessons l ON l.unit_id=u.id LEFT JOIN exercises e ON l.id=e.lesson_id WHERE a.is_active ORDER BY a.code,p.order_index,u.order_index,l.order_index,e.order_index,e.id;
SELECT json_build_array('card',language_code,jlpt_level,d.slug,c.sort_order,c.id,front_text,back_meaning,reading) FROM flashcard_decks d LEFT JOIN flashcard_cards c ON c.deck_id=d.id ORDER BY d.slug,c.sort_order,c.id;
SELECT json_build_array('grammar',a.code,p.code,g.code,g.order_index,g.id,g.title,g.explanation,g.examples) FROM grammar_points g JOIN proficiency_levels p ON g.level_id=p.id JOIN languages a ON a.id=p.language_id WHERE a.is_active ORDER BY a.code,p.code,g.code;
COMMIT;
