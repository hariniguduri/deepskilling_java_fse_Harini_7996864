import { Component, DebugElement } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { HighlightDirective } from './highlight.directive';

/** Host component used to apply the directive in an isolated test context. */
@Component({
  template: `<div appHighlight="yellow">Hover me</div>`,
  imports: [HighlightDirective],
})
class TestHostComponent {}

describe('HighlightDirective', () => {
  let fixture: ComponentFixture<TestHostComponent>;
  let el: DebugElement;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TestHostComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(TestHostComponent);
    fixture.detectChanges();
    el = fixture.debugElement.query(By.directive(HighlightDirective));
  });

  it('should create an instance', () => {
    const directiveInstance = el.injector.get(HighlightDirective);
    expect(directiveInstance).toBeTruthy();
  });

  it('should apply highlight colour on mouseenter', () => {
    el.triggerEventHandler('mouseenter', null);
    fixture.detectChanges();
    expect((el.nativeElement as HTMLElement).style.backgroundColor).toBe('yellow');
  });

  it('should remove highlight colour on mouseleave', () => {
    el.triggerEventHandler('mouseenter', null);
    el.triggerEventHandler('mouseleave', null);
    fixture.detectChanges();
    expect((el.nativeElement as HTMLElement).style.backgroundColor).toBe('');
  });
});
