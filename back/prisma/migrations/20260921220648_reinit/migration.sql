/*
  Warnings:

  - You are about to drop the column `created_at` on the `ClubEvnt` table. All the data in the column will be lost.
  - You are about to drop the column `end_date` on the `ClubEvnt` table. All the data in the column will be lost.
  - You are about to drop the column `start_date` on the `ClubEvnt` table. All the data in the column will be lost.
  - You are about to drop the column `updated_at` on the `ClubEvnt` table. All the data in the column will be lost.
  - You are about to drop the column `created_at` on the `TeamMember` table. All the data in the column will be lost.
  - You are about to drop the column `updated_at` on the `TeamMember` table. All the data in the column will be lost.
  - You are about to drop the column `birth_date` on the `User` table. All the data in the column will be lost.
  - You are about to drop the column `created_at` on the `User` table. All the data in the column will be lost.
  - You are about to drop the column `firstname` on the `User` table. All the data in the column will be lost.
  - You are about to drop the column `media_id` on the `User` table. All the data in the column will be lost.
  - You are about to drop the column `name` on the `User` table. All the data in the column will be lost.
  - You are about to drop the column `profile_picture_id` on the `User` table. All the data in the column will be lost.
  - You are about to drop the column `updated_at` on the `User` table. All the data in the column will be lost.
  - Added the required column `endDate` to the `ClubEvnt` table without a default value. This is not possible if the table is not empty.
  - Added the required column `startDate` to the `ClubEvnt` table without a default value. This is not possible if the table is not empty.
  - Added the required column `updatedAt` to the `ClubEvnt` table without a default value. This is not possible if the table is not empty.
  - Added the required column `updatedAt` to the `TeamMember` table without a default value. This is not possible if the table is not empty.
  - Added the required column `birthDate` to the `User` table without a default value. This is not possible if the table is not empty.
  - Added the required column `firstName` to the `User` table without a default value. This is not possible if the table is not empty.
  - Added the required column `lastName` to the `User` table without a default value. This is not possible if the table is not empty.
  - Added the required column `updatedAt` to the `User` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE `ClubEvnt` DROP COLUMN `created_at`,
    DROP COLUMN `end_date`,
    DROP COLUMN `start_date`,
    DROP COLUMN `updated_at`,
    ADD COLUMN `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    ADD COLUMN `endDate` DATETIME(3) NOT NULL,
    ADD COLUMN `startDate` DATETIME(3) NOT NULL,
    ADD COLUMN `updatedAt` DATETIME(3) NOT NULL;

-- AlterTable
ALTER TABLE `TeamMember` DROP COLUMN `created_at`,
    DROP COLUMN `updated_at`,
    ADD COLUMN `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    ADD COLUMN `updatedAt` DATETIME(3) NOT NULL;

-- AlterTable
ALTER TABLE `User` DROP COLUMN `birth_date`,
    DROP COLUMN `created_at`,
    DROP COLUMN `firstname`,
    DROP COLUMN `media_id`,
    DROP COLUMN `name`,
    DROP COLUMN `profile_picture_id`,
    DROP COLUMN `updated_at`,
    ADD COLUMN `birthDate` DATETIME(3) NOT NULL,
    ADD COLUMN `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    ADD COLUMN `firstName` VARCHAR(31) NOT NULL,
    ADD COLUMN `lastName` VARCHAR(31) NOT NULL,
    ADD COLUMN `mediaId` INTEGER NULL,
    ADD COLUMN `profilePictureId` INTEGER NULL,
    ADD COLUMN `updatedAt` DATETIME(3) NOT NULL;
