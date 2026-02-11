import { Component, OnInit, Input } from '@angular/core';

import { Recipe } from '../../recipe.model';
import { RecipeService } from '../../recipe.service';

@Component({
  selector: 'app-recipe-item',
  templateUrl: './recipe-item.component.html',
  styleUrls: ['./recipe-item.component.css'],
})
export class RecipeItemComponent implements OnInit {
  @Input() recipe!: Recipe;
  selectedRecipe!: Recipe;
  constructor(private recipeService: RecipeService) {}

  ngOnInit() {
    this.selectedRecipe = this.recipe;
  }

  onSelected() {
    // this.recipeService.recipeSelected.emit(this.recipe);
    this.recipeService.recipeSelected.next(this.recipe);
  }
}
