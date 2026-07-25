// Vendor machines API service
const BASE_URL = "http://staging.maamaas.com:8080/protohub/api/vendor/machines";

// ===== GET /protohub/api/vendor/machines?vendorId=... =====
export async function getMachines(vendorId) {
  const res = await fetch(`${BASE_URL}?vendorId=${encodeURIComponent(vendorId)}`, {
    method: "GET",
    headers: { Accept: "application/json" },
  });

  if (!res.ok) {
    const text = await res.text().catch(() => "");
    throw new Error(text || `Failed to load machines (status ${res.status})`);
  }

  return res.json();
}

// ===== POST /protohub/api/vendor/machines?vendorId=...  (multipart/form-data) =====
export async function createMachine(vendorId, machine, imageFile) {
  const formData = new FormData();

  formData.append(
    "machineData",
    new Blob([JSON.stringify(machine)], { type: "application/json" })
  );

  if (imageFile) {
    const files = Array.isArray(imageFile) || imageFile instanceof FileList
      ? Array.from(imageFile)
      : [imageFile];

    files.forEach((file) => {
      formData.append("images", file);
    });
  }

  const res = await fetch(`${BASE_URL}?vendorId=${encodeURIComponent(vendorId)}`, {
    method: "POST",
    body: formData,
  });

  if (!res.ok) {
    const text = await res.text().catch(() => "");
    throw new Error(text || `Failed to add machine (status ${res.status})`);
  }

  return res.json().catch(() => ({}));
}

// ===== PUT /protohub/api/vendor/machines/{machineId}  (multipart/form-data) =====
// Same two-part shape as create: "machineData" (JSON) + optional "images" files.
// If your backend only expects JSON (no file part) for updates, drop the
// FormData branch below and send `machine` directly as a JSON body instead —
// see the commented alternative underneath.
export async function updateMachine(machineId, machine, imageFile) {
  const formData = new FormData();

  formData.append(
    "machineData",
    new Blob([JSON.stringify(machine)], { type: "application/json" })
  );

  if (imageFile) {
    const files = Array.isArray(imageFile) || imageFile instanceof FileList
      ? Array.from(imageFile)
      : [imageFile];

    files.forEach((file) => {
      formData.append("images", file);
    });
  }

  const res = await fetch(`${BASE_URL}/${encodeURIComponent(machineId)}`, {
    method: "PUT",
    body: formData,
  });

  if (!res.ok) {
    const text = await res.text().catch(() => "");
    throw new Error(text || `Failed to update machine (status ${res.status})`);
  }

  return res.json().catch(() => ({}));
}

/* ---- Alternative, if the update endpoint expects plain JSON instead of multipart ----
export async function updateMachine(machineId, machine) {
  const res = await fetch(`${BASE_URL}/${encodeURIComponent(machineId)}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(machine),
  });

  if (!res.ok) {
    const text = await res.text().catch(() => "");
    throw new Error(text || `Failed to update machine (status ${res.status})`);
  }

  return res.json().catch(() => ({}));
}
------------------------------------------------------------------------------- */

// ===== DELETE /protohub/api/vendor/machines/{machineId} =====
export async function deleteMachine(machineId) {
  const res = await fetch(`${BASE_URL}/${encodeURIComponent(machineId)}`, {
    method: "DELETE",
  });

  if (!res.ok) {
    const text = await res.text().catch(() => "");
    throw new Error(text || `Failed to delete machine (status ${res.status})`);
  }

  // DELETE often returns 204 No Content — guard against empty body
  return res.text().then((t) => (t ? JSON.parse(t) : {})).catch(() => ({}));
}