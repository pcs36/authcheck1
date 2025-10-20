/*
  Warnings:

  - You are about to drop the column `email` on the `user` table. All the data in the column will be lost.
  - You are about to drop the column `name` on the `user` table. All the data in the column will be lost.
  - You are about to drop the column `userImage` on the `user` table. All the data in the column will be lost.
  - A unique constraint covering the columns `[email_id]` on the table `User` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `contact_no` to the `User` table without a default value. This is not possible if the table is not empty.
  - Added the required column `email_id` to the `User` table without a default value. This is not possible if the table is not empty.
  - Added the required column `first_name` to the `User` table without a default value. This is not possible if the table is not empty.
  - Added the required column `is_deleted` to the `User` table without a default value. This is not possible if the table is not empty.
  - Added the required column `last_name` to the `User` table without a default value. This is not possible if the table is not empty.
  - Added the required column `middle_name` to the `User` table without a default value. This is not possible if the table is not empty.
  - Added the required column `salary` to the `User` table without a default value. This is not possible if the table is not empty.
  - Added the required column `status` to the `User` table without a default value. This is not possible if the table is not empty.

*/
-- DropIndex
DROP INDEX `User_email_key` ON `user`;

-- AlterTable
ALTER TABLE `user` DROP COLUMN `email`,
    DROP COLUMN `name`,
    DROP COLUMN `userImage`,
    ADD COLUMN `contact_no` VARCHAR(191) NOT NULL,
    ADD COLUMN `email_id` VARCHAR(191) NOT NULL,
    ADD COLUMN `first_name` VARCHAR(191) NOT NULL,
    ADD COLUMN `image_path` VARCHAR(191) NOT NULL DEFAULT 'defaultUser.png',
    ADD COLUMN `is_deleted` INTEGER NOT NULL,
    ADD COLUMN `last_name` VARCHAR(191) NOT NULL,
    ADD COLUMN `middle_name` VARCHAR(191) NOT NULL,
    ADD COLUMN `salary` VARCHAR(191) NOT NULL,
    ADD COLUMN `status` INTEGER NOT NULL;

-- CreateIndex
CREATE UNIQUE INDEX `User_email_id_key` ON `User`(`email_id`);
