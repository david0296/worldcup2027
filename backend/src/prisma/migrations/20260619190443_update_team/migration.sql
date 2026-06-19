/*
  Warnings:

  - Added the required column `isoLong` to the `Team` table without a default value. This is not possible if the table is not empty.

*/
-- RedefineTables
PRAGMA defer_foreign_keys=ON;
PRAGMA foreign_keys=OFF;
CREATE TABLE "new_Team" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "name" TEXT NOT NULL,
    "iso" TEXT NOT NULL,
    "isoLong" TEXT NOT NULL,
    "groupId" INTEGER,
    CONSTRAINT "Team_groupId_fkey" FOREIGN KEY ("groupId") REFERENCES "Group" ("id") ON DELETE SET NULL ON UPDATE CASCADE
);
INSERT INTO "new_Team" ("groupId", "id", "iso", "name") SELECT "groupId", "id", "iso", "name" FROM "Team";
DROP TABLE "Team";
ALTER TABLE "new_Team" RENAME TO "Team";
CREATE UNIQUE INDEX "Team_name_key" ON "Team"("name");
CREATE UNIQUE INDEX "Team_iso_key" ON "Team"("iso");
CREATE UNIQUE INDEX "Team_isoLong_key" ON "Team"("isoLong");
PRAGMA foreign_keys=ON;
PRAGMA defer_foreign_keys=OFF;
