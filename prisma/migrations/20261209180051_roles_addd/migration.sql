-- DropForeignKey
ALTER TABLE "staff" DROP CONSTRAINT "staff_branch_id_fkey";

-- AlterTable
ALTER TABLE "staff" ALTER COLUMN "branch_id" DROP NOT NULL;

-- AddForeignKey
ALTER TABLE "staff" ADD CONSTRAINT "staff_branch_id_fkey" FOREIGN KEY ("branch_id") REFERENCES "branches"("id") ON DELETE SET NULL ON UPDATE CASCADE;
