import { describe, it, expect, beforeEach } from 'vitest';
import { SavedService } from './saved';

describe('SavedService', () => {
  let service: SavedService;

  beforeEach(() => {
    service = new SavedService();
  });

  it('starts with an empty list', () => {
    expect(service.ids()).toEqual([]);
  });

  it('saves a student', () => {
    service.toggle(1);
    expect(service.ids()).toEqual([1]);
  });

  it('removes a student toggled twice', () => {
    service.toggle(3);
    service.toggle(3);
    expect(service.ids()).toEqual([]);
  });

  it('returns the correct count', () => {
    service.toggle(1);
    service.toggle(2);
    expect(service.count()).toBe(2);
  });

  it('gives a new array every time', () => {
    const oldIds = service.ids();
    service.toggle(1);
    expect(service.ids()).not.toBe(oldIds);
  });
});
