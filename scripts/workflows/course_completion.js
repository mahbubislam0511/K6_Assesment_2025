import { group, sleep } from 'k6';
import { check } from 'k6';
import { login } from '../common/auth.js';
import { getCourses, enroll, markQuizComplete, updateProgress } from '../common/apiClient.js';
import { pickCourseId } from '../common/data.js';

export let options = {
  vus: 10,
  duration: '2m',
  thresholds: {
    'http_req_duration': ['p(95)<800'],
  },
};

export default function () {
  group('Course Completion workflow', function () {
    const token = login(__ENV.K6_USER_EMAIL, __ENV.K6_PASSWORD);
    const coursesRes = getCourses(token);
    const courseId = pickCourseId(coursesRes);
    check(courseId, { 'valid courseId': v => v !== null });

    // enroll user
    const enrollRes = enroll(token, { course_id: courseId });
    check(enrollRes, { 'enroll success': r => r.status === 200 || r.status === 201 });

    // assume section_index 0 exists; in robust scripts, verify from course data
    const sectionIndex = 0;
    const quizRes = markQuizComplete(token, courseId, sectionIndex);
    check(quizRes, { 'quiz complete success': r => r.status === 200 || r.status === 204 });

    // update progress (payload depends on API contract)
    const updateRes = updateProgress(token, { course_id: courseId, progress: 100 });
    check(updateRes, { 'update progress success': r => r.status === 200 });
    sleep(1);
  });
}