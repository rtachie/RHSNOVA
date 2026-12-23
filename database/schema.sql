-- MySQL 8.4, empty schema, strict mode. Run with the mysql client.
CREATE TABLE customer (
  customer_id INT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
  full_name VARCHAR(100) NOT NULL,
  phone VARCHAR(24) NOT NULL,
  email VARCHAR(254) NOT NULL,
  CHECK (CHAR_LENGTH(TRIM(full_name)) > 0),
  CHECK (CHAR_LENGTH(TRIM(phone)) > 0),
  CHECK (CHAR_LENGTH(TRIM(email)) > 0),
  INDEX by_name (full_name)
) ENGINE=InnoDB;

CREATE TABLE installation (
  installation_id INT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
  customer_id INT UNSIGNED NOT NULL,
  site VARCHAR(160) NOT NULL,
  capacity_kwp DECIMAL(10,2) NOT NULL,
  scheduled_date DATE NOT NULL,
  status VARCHAR(16) NOT NULL DEFAULT 'Scheduled',
  CHECK (CHAR_LENGTH(TRIM(site)) > 0),
  FOREIGN KEY (customer_id) REFERENCES customer(customer_id) ON DELETE RESTRICT,
  CHECK (capacity_kwp > 0),
  CHECK (status IN ('Scheduled','In Progress','Completed'))
) ENGINE=InnoDB;

CREATE TABLE energy_record (
  record_id INT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
  installation_id INT UNSIGNED NOT NULL,
  generation_date DATE NOT NULL,
  kwh DECIMAL(10,2) NOT NULL,
  FOREIGN KEY (installation_id) REFERENCES installation(installation_id) ON DELETE RESTRICT,
  CHECK (kwh >= 0),
  UNIQUE (installation_id, generation_date),
  INDEX by_day (generation_date)
) ENGINE=InnoDB;

DELIMITER //
CREATE TRIGGER project_start BEFORE INSERT ON installation FOR EACH ROW
BEGIN
 IF NEW.status <> 'Scheduled' THEN SIGNAL SQLSTATE '45000' SET MESSAGE_TEXT='Schedule first'; END IF;
END//
CREATE TRIGGER project_step BEFORE UPDATE ON installation FOR EACH ROW
BEGIN
 IF NOT (NEW.status=OLD.status OR (OLD.status='Scheduled' AND NEW.status='In Progress') OR (OLD.status='In Progress' AND NEW.status='Completed')) THEN
 SIGNAL SQLSTATE '45000' SET MESSAGE_TEXT='Invalid transition'; END IF;
END//
CREATE TRIGGER reading_insert BEFORE INSERT ON energy_record FOR EACH ROW
BEGIN
 IF NOT EXISTS (SELECT 1 FROM installation WHERE installation_id=NEW.installation_id AND status='Completed') THEN
 SIGNAL SQLSTATE '45000' SET MESSAGE_TEXT='Completed installation required'; END IF;
END//
CREATE TRIGGER reading_update BEFORE UPDATE ON energy_record FOR EACH ROW
BEGIN
 IF NOT EXISTS (SELECT 1 FROM installation WHERE installation_id=NEW.installation_id AND status='Completed') THEN
 SIGNAL SQLSTATE '45000' SET MESSAGE_TEXT='Completed installation required'; END IF;
END//
DELIMITER ;
