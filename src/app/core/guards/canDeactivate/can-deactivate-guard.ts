import { DOCUMENT, inject } from '@angular/core';
import { CanDeactivateFn } from '@angular/router';

export const canDeactivateGuard: CanDeactivateFn<unknown> = (
  component,
  currentRoute,
  currentState,
  nextState,
) => {
  const document = inject(DOCUMENT);

  const formElement = document.querySelector('form');

  if(formElement?.classList.contains('ng-dirty')){
    return confirm("Etes vous sûr de vouloir quitter ?");
  }

  return true;
};
