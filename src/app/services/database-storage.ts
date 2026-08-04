import { Service } from '@angular/core';

import { Database } from '../models/database';

@Service()
export class Storage {

  private readonly STORAGE_KEY =
    'flashcards-db';

  load(): Database | null {

    const json =
      localStorage.getItem(
        this.STORAGE_KEY
      );

    if (!json) {
      return null;
    }

    return JSON.parse(json);

  }

  save(
    database: Database
  ): void {

    localStorage.setItem(

      this.STORAGE_KEY,

      JSON.stringify(database)

    );

  }

}