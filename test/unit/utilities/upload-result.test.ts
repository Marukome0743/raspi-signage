import { expect, test } from "bun:test"
import { failedUploads, type UploadResult } from "@/src/services/upload-result"

test("retains only failed files in selection order, even for rejected requests", async () => {
  const results = await Promise.allSettled<UploadResult>([
    Promise.resolve({ ok: true }),
    Promise.resolve({ ok: false, message: "Storage failed" }),
    Promise.reject(new Error("network")),
    Promise.resolve({ ok: true }),
  ])
  expect(failedUploads(results)).toEqual([1, 2])
})

test("keeps none when every upload succeeds", () => {
  expect(failedUploads([{ status: "fulfilled", value: { ok: true } }])).toEqual(
    [],
  )
})
