import { Component, Input, ChangeDetectionStrategy } from '@angular/core';

@Component({
  selector: 'sr-external-link',
  imports: [],
  templateUrl: './external-link.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './external-link.component.scss',
})
export class ExternalLinkComponent {
  @Input() href: string = '';
}
