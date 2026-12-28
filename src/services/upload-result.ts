export type UploadResult = { ok: true } | { ok: false; message: string }

export function failedUploads(
  results: PromiseSettledResult<UploadResult>[],
): number[] {
  return results.flatMap((result, index) =>
    result.status === "rejected" || !result.value.ok ? [index] : [],
  )
}
