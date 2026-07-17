import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Course } from '../../models/course.model';
import { CourseService } from '../../services/course.service';

@Component({
  selector: 'app-course-detail',
  imports: [CommonModule],
  templateUrl: './course-detail.component.html',
  styleUrl: './course-detail.component.css',
})
export class CourseDetailComponent implements OnInit {
  course: Course | undefined;
  errorMessage = '';

  constructor(
    private readonly route: ActivatedRoute,
    private readonly router: Router,
    private readonly courseService: CourseService,
  ) {}

  ngOnInit(): void {
    // Read route parameter :id — snapshot is fine here because the component
    // is always re-created on navigation to a different course.
    const idParam = this.route.snapshot.paramMap.get('id');
    if (idParam) {
      const id = Number(idParam);
      this.course = this.courseService.getCourseById(id);
      if (!this.course) {
        this.errorMessage = `Course with ID ${id} not found.`;
      }
    }
  }

  goBack(): void {
    this.router.navigate(['/courses']);
  }
}
