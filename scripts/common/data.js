// A small helper to provide realistic inputs (expand to many)
export function pickCourseId(coursesResponse) {
  const body = coursesResponse.json();
  if (!Array.isArray(body) || body.length === 0) return null;
  // choose a valid course id (rotate or random with seed)
  return body[0].id; // or use randomized but validated selection
}