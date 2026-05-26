import { Component } from '@angular/core';
import { Card, Minister } from '../card/card';
import { ministerData } from '../ministerData';

@Component({
  selector: 'app-ministers',
  imports: [Card],
  templateUrl: './ministers.html',
  styleUrl: './ministers.css',
})
export class Ministers {
  ministers: Minister[] = ministerData;
}
