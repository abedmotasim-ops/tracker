ALTER TABLE `activities` ADD `locationCoordinates` varchar(100);--> statement-breakpoint
ALTER TABLE `activities` ADD `quantity` varchar(255);--> statement-breakpoint
ALTER TABLE `activities` ADD `startTime` varchar(5);--> statement-breakpoint
ALTER TABLE `activities` ADD `endTime` varchar(5);--> statement-breakpoint
ALTER TABLE `activities` ADD `teamMembers` text;--> statement-breakpoint
ALTER TABLE `invoices` ADD `fileType` varchar(50) DEFAULT 'invoice';