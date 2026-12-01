import { Injectable, signal, computed } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class SavedService {
  private readonly _ids = signal<number[]>([]);

  readonly ids = this._ids.asReadonly();

  readonly count = computed(() => this.ids().length);

  toggle(id: number) {
    this._ids.update(ids =>
      ids.includes(id)
        ? ids.filter(i => i !== id)
        : [...ids, id]
    );
  }

  isSaved(id: number): boolean {
    return this.ids().includes(id);
  }
}
