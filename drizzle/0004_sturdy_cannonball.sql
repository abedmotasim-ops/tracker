CREATE TABLE `coverImages` (
	`id` int AUTO_INCREMENT NOT NULL,
	`userId` int NOT NULL,
	`imageUrl` text NOT NULL,
	`s3Key` varchar(255) NOT NULL,
	`fileName` varchar(255) NOT NULL,
	`mimeType` varchar(100) DEFAULT 'image/jpeg',
	`fileSize` int,
	`isActive` boolean DEFAULT true,
	`uploadedAt` timestamp NOT NULL DEFAULT (now()),
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `coverImages_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
ALTER TABLE `coverImages` ADD CONSTRAINT `coverImages_userId_users_id_fk` FOREIGN KEY (`userId`) REFERENCES `users`(`id`) ON DELETE no action ON UPDATE no action;