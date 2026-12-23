START TRANSACTION;
INSERT INTO customer VALUES (1001,'Lumen Studio','000-000-0000','lumen@example.com'),(1002,'Bayu Works','000-000-0001','bayu@example.com');
INSERT INTO installation VALUES (101,1001,'North roof',12,'2026-10-01','Scheduled'),(102,1002,'East depot',18,'2026-10-09','Scheduled');
UPDATE installation SET status='In Progress' WHERE installation_id IN (101,102);
UPDATE installation SET status='Completed' WHERE installation_id IN (101,102);
INSERT INTO energy_record VALUES (1,101,'2026-11-01',32),(2,102,'2026-11-01',47),(3,101,'2026-11-02',28);
COMMIT;
SELECT SUM(kwh) AS expected_60 FROM energy_record WHERE installation_id=101 AND generation_date BETWEEN '2026-11-01' AND '2026-11-02';
