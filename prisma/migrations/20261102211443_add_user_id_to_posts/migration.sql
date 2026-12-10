-- Add nullable userId first
ALTER TABLE `posts` ADD COLUMN `userId` INTEGER NULL;

-- Create a placeholder user for existing posts
INSERT INTO `User` (`email`, `password`)
VALUES ('legacy-posts@example.com', 'MIGRATION_PLACEHOLDER_NOT_FOR_LOGIN');

-- Connect existing posts to that user
UPDATE `posts`
SET `userId` = (
    SELECT `id` FROM `User`
    WHERE `email` = 'legacy-posts@example.com'
    LIMIT 1
)
WHERE `userId` IS NULL;

-- Make userId required
ALTER TABLE `posts` MODIFY `userId` INTEGER NOT NULL;

-- Create Tags
CREATE TABLE `Tags` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `name` VARCHAR(191) NOT NULL,
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- Create PostTag
CREATE TABLE `PostTag` (
    `tagId` INTEGER NOT NULL,
    `postId` INTEGER NOT NULL,
    PRIMARY KEY (`tagId`, `postId`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- Add foreign keys
ALTER TABLE `posts`
ADD CONSTRAINT `Posts_userId_fkey`
FOREIGN KEY (`userId`) REFERENCES `User`(`id`)
ON DELETE RESTRICT ON UPDATE CASCADE;

ALTER TABLE `PostTag`
ADD CONSTRAINT `PostTag_tagId_fkey`
FOREIGN KEY (`tagId`) REFERENCES `Tags`(`id`)
ON DELETE RESTRICT ON UPDATE CASCADE;

ALTER TABLE `PostTag`
ADD CONSTRAINT `PostTag_postId_fkey`
FOREIGN KEY (`postId`) REFERENCES `posts`(`id`)
ON DELETE RESTRICT ON UPDATE CASCADE;