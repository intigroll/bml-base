import {
  Component,
  EventEmitter,
  Input,
  Output,
} from '@angular/core';
import { SPACE, ENTER } from '@angular/cdk/keycodes';
import { MatChipInputEvent } from '@angular/material/chips';
import Tag from '@type/tag';

@Component({
  selector: 'bml-tag-list',
  templateUrl: './tag-list.component.html',
})
export class TagListComponent {
  @Input() classAttributes = '';

  @Input() label = '';

  @Input() placeholder = '';

  @Input() tags: Tag[] = [];

  @Input() width = '';

  @Output() tagsChanged: EventEmitter<string[]> = new EventEmitter<string[]>();

  public selectable = true;

  public removable = true;

  public addOnBlur = true;

  readonly separatorKeysCodes = [ENTER, SPACE] as const;

  public add(event: MatChipInputEvent): void {
    const value = (event.value || '').trim();
    if (value) {
      this.tags.push({ tag: value } as Tag);
    }
    event.chipInput?.clear();
  }

  public remove(tag: Tag): void {
    const index = this.tags.indexOf(tag);
    if (index > -1) {
      this.tags.splice(index, 1);
    }
  }
}
