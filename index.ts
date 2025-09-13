import { ajax } from "rxjs/ajax";

const src$ = ajax.getJSON('/api/user');
src$.subscribe();
src$.subscribe();
