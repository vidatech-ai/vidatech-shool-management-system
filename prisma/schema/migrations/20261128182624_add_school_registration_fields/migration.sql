-- CreateEnum
CREATE TYPE "SchoolType" AS ENUM ('PUBLIC', 'PRIVATE', 'INTERNATIONAL', 'SPECIAL_NEEDS');

-- AlterTable
ALTER TABLE "schools" ADD COLUMN     "address" TEXT,
ADD COLUMN     "code" TEXT,
ADD COLUMN     "subCounty" TEXT,
ADD COLUMN     "type" "SchoolType";

-- CreateIndex
CREATE UNIQUE INDEX "schools_code_key" ON "schools"("code");

