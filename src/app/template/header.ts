import { Component } from '@angular/core';

@Component({
    selector: 'app-header',
    templateUrl: './header.html',
    styleUrls: ['./header.css']
})
export class header {
    title = 'Taskflow';
    canDelete = false;
    rename() { this.title = 'mes taches  '; }
}