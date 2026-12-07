/*
  Warnings:

  - You are about to drop the column `createdAt` on the `User` table. All the data in the column will be lost.
  - You are about to drop the column `updatedAt` on the `User` table. All the data in the column will be lost.
  - Added the required column `birth_date` to the `User` table without a default value. This is not possible if the table is not empty.
  - Added the required column `firstname` to the `User` table without a default value. This is not possible if the table is not empty.
  - Added the required column `name` to the `User` table without a default value. This is not possible if the table is not empty.
  - Added the required column `password` to the `User` table without a default value. This is not possible if the table is not empty.
  - Added the required column `updated_at` to the `User` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE `User` DROP COLUMN `createdAt`,
    DROP COLUMN `updatedAt`,
    ADD COLUMN `bio` VARCHAR(191) NULL,
    ADD COLUMN `birth_date` DATETIME(3) NOT NULL,
    ADD COLUMN `created_at` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    ADD COLUMN `firstname` VARCHAR(31) NOT NULL,
    ADD COLUMN `height` INTEGER NULL,
    ADD COLUMN `media_id` INTEGER NULL,
    ADD COLUMN `name` VARCHAR(31) NOT NULL,
    ADD COLUMN `notes` VARCHAR(255) NULL,
    ADD COLUMN `password` VARCHAR(320) NOT NULL,
    ADD COLUMN `position` ENUM('PLACEHOLDER1', 'PLACEHOLDER2') NULL,
    ADD COLUMN `profile_picture_id` INTEGER NULL,
    ADD COLUMN `refreshToken` TEXT NULL,
    ADD COLUMN `role` ENUM('FOLLOWER', 'PLAYER', 'COACH') NOT NULL DEFAULT 'FOLLOWER',
    ADD COLUMN `updated_at` DATETIME(3) NOT NULL,
    ADD COLUMN `weight` INTEGER NULL,
    MODIFY `email` VARCHAR(255) NOT NULL;

-- CreateTable
CREATE TABLE `ClubEvnt` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `creatorId` INTEGER NOT NULL,
    `type` ENUM('PRACTICE', 'MATCH') NOT NULL,
    `address` VARCHAR(64) NOT NULL,
    `start_date` DATETIME(3) NOT NULL,
    `end_date` DATETIME(3) NOT NULL,
    `title` VARCHAR(64) NOT NULL,
    `teamId` INTEGER NULL,
    `created_at` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updated_at` DATETIME(3) NOT NULL,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `TeamMember` (
    `clubEvntId` INTEGER NOT NULL,
    `userId` INTEGER NOT NULL,
    `position` ENUM('PLACEHOLDER1', 'PLACEHOLDER2') NOT NULL,
    `created_at` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updated_at` DATETIME(3) NOT NULL,

    PRIMARY KEY (`userId`, `clubEvntId`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- AddForeignKey
ALTER TABLE `ClubEvnt` ADD CONSTRAINT `ClubEvnt_creatorId_fkey` FOREIGN KEY (`creatorId`) REFERENCES `User`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `TeamMember` ADD CONSTRAINT `TeamMember_userId_fkey` FOREIGN KEY (`userId`) REFERENCES `User`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `TeamMember` ADD CONSTRAINT `TeamMember_clubEvntId_fkey` FOREIGN KEY (`clubEvntId`) REFERENCES `ClubEvnt`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;
