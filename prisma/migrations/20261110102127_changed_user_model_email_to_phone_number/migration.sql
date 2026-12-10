/*
  Warnings:

  - You are about to drop the column `email` on the `user` table. All the data in the column will be lost.
  - A unique constraint covering the columns `[phone-number]` on the table `User` will be added. If there are existing duplicate values, this will fail.

*/
-- DropIndex
DROP INDEX `User_email_key` ON `user`;

-- AlterTable
ALTER TABLE `user` DROP COLUMN `email`,
    ADD COLUMN `phone-number` VARCHAR(191) NULL;

-- CreateIndex
CREATE UNIQUE INDEX `User_phone-number_key` ON `User`(`phone-number`);

-- CreateIndex
CREATE INDEX `User_phone-number_idx` ON `User`(`phone-number`);
