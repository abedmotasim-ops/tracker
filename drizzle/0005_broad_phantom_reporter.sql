CREATE TABLE `activityIncentives` (
	`id` int AUTO_INCREMENT NOT NULL,
	`activityId` int NOT NULL,
	`amount` int NOT NULL,
	`currency` varchar(3) DEFAULT 'USD',
	`notes` text,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `activityIncentives_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `activityMedicines` (
	`id` int AUTO_INCREMENT NOT NULL,
	`activityId` int NOT NULL,
	`medicineId` int NOT NULL,
	`quantity` int NOT NULL DEFAULT 1,
	`notes` text,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `activityMedicines_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `camps` (
	`id` int AUTO_INCREMENT NOT NULL,
	`name` varchar(255) NOT NULL,
	`location` varchar(255),
	`description` text,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `camps_id` PRIMARY KEY(`id`),
	CONSTRAINT `camps_name_unique` UNIQUE(`name`)
);
--> statement-breakpoint
CREATE TABLE `medicalMedicines` (
	`id` int AUTO_INCREMENT NOT NULL,
	`name` varchar(255) NOT NULL,
	`category` varchar(100) NOT NULL,
	`unit` varchar(50) DEFAULT 'piece',
	`quantity` int DEFAULT 0,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `medicalMedicines_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
ALTER TABLE `users` MODIFY COLUMN `role` enum('user','admin','doctor','photographer') NOT NULL DEFAULT 'user';--> statement-breakpoint
ALTER TABLE `activityIncentives` ADD CONSTRAINT `activityIncentives_activityId_activities_id_fk` FOREIGN KEY (`activityId`) REFERENCES `activities`(`id`) ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `activityMedicines` ADD CONSTRAINT `activityMedicines_activityId_activities_id_fk` FOREIGN KEY (`activityId`) REFERENCES `activities`(`id`) ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `activityMedicines` ADD CONSTRAINT `activityMedicines_medicineId_medicalMedicines_id_fk` FOREIGN KEY (`medicineId`) REFERENCES `medicalMedicines`(`id`) ON DELETE no action ON UPDATE no action;