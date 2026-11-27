import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'color',
  standalone: true
})
export class ColorPipe implements PipeTransform {
  transform(title: string): string {
    if (title.length > 10) {
      return '#e53935'; // rouge si > 10 caractères
    } else {
      return '#2e7d32'; // vert si <= 10 caractères
    }
  }
}
