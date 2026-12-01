// Explicit teaching models: these functions do not evaluate student-supplied code.
export type AnimalState = { name: string; age: number };
export function newAnimals(): AnimalState[] {
  return [{ name: 'נורי', age: 2 }, { name: 'לונה', age: 4 }];
}

export function setAge(animal: AnimalState, value: number, guarded: boolean): boolean {
  if (guarded && value < 0) return false;
  animal.age = value;
  return true;
}

export type SnippetKind = 'gs' | 'propfull' | 'prop';
export type SnippetValues = { type: string; field: string; name: string };
export const snippetOrder: Record<SnippetKind, (keyof SnippetValues)[]> = {
  gs: ['type', 'field', 'name'], propfull: ['type', 'field', 'name'], prop: ['type', 'name'],
};

export function snippetTemplate(xml: string): string {
  const body = xml.match(/<!\[CDATA\[([\s\S]*?)\]\]>/)?.[1];
  if (!body) throw new Error('gs.snippet has no code body');
  return body.replace(/\r\n/g, '\n').replace(/^\t/gm, '').replace(/\t/g, '    ')
    .replaceAll('$Type$', '$type$').replaceAll('$fieldName$', '$field$').replaceAll('$PropertyName$', '$name$');
}

// Matches the installed Visual Studio C# templates (layout normalized).
export const propertyTemplates = {
  prop: 'public $type$ $name$ { get; set; }',
  propfull: 'private $type$ $field$;\n\npublic $type$ $name$\n{\n    get { return $field$; }\n    set { $field$ = value; }\n}',
};

export function expandSnippet(template: string, values: SnippetValues): string {
  return template.replace(/\$(type|field|name)\$/g, (_, key: keyof SnippetValues) => values[key]);
}

export type Row = { id: number; name: string };
export type Persistence = { migration: boolean; schema: boolean; tracked: boolean; saved: boolean; animal: Row; rows: Row[] };
export function newPersistence(): Persistence {
  return { migration: false, schema: false, tracked: false, saved: false, animal: { id: 1, name: 'נורי' }, rows: [] };
}
export function persistAction(state: Persistence, action: 'migration' | 'update' | 'add' | 'save' | 'rename'): string {
  switch (action) {
    case 'migration': state.migration = true; return 'נוצר תיאור לשינוי המבנה. המסד עדיין לא השתנה.';
    case 'update':
      if (!state.migration) return 'קודם צרו מיגרציה שמתארת את הטבלה.';
      state.schema = true; return 'המיגרציה הוחלה: קיימת טבלת Animals. יצירת הטבלה לא מוסיפה את נורי.';
    case 'add': state.tracked = true; return 'האובייקט במעקב. Add לא שלחה INSERT למסד.';
    case 'rename': state.animal.name = state.animal.name === 'נורי' ? 'נורי החדש' : 'נורי'; return 'ה־setter שינה את האובייקט בזיכרון בלבד. בדקו את הטבלה.';
    case 'save':
      if (!state.schema) return 'השמירה נכשלת: הטבלה עדיין לא קיימת. החילו את המיגרציה.';
      if (!state.tracked) return 'אין אובייקט במעקב לשמירה. קודם הפעילו Add.';
      state.rows = [{ ...state.animal }]; state.saved = true;
      return 'SaveChangesAsync שמרה עותק של הנתונים במסד. כעת השם בטבלה תואם לשם באובייקט.';
  }
}

export const keepers = [{ id: 1, name: 'צוות המקלט' }, { id: 2, name: 'דנה' }];
export type NavigationState = { keeperId: number | null; loaded: boolean; keeper: (typeof keepers)[number] | null };
export function queryAnimal(keeperId: number | null, include: boolean): NavigationState {
  return { keeperId, loaded: include, keeper: include ? keepers.find(k => k.id === keeperId) ?? null : null };
}
export function navigationMeaning(state: NavigationState): string {
  if (state.keeperId === null) return 'טרם שויך מטפל: KeeperId הוא null.';
  if (!state.loaded) return 'קיים שיוך במסד, אבל המטפל לא נטען באובייקט הזה.';
  return `המטפל נטען: ${state.keeper!.name}. אפשר לקרוא animal.Keeper.Name.`;
}

export function normalizeCode(value: string): string {
  return value.replace(/"(?:\\.|[^"\\])*"|\s+/g, token => token.startsWith('"') ? token : '');
}
export function validIdentifier(value: string): boolean {
  return /^[A-Za-z_][A-Za-z0-9_]*$/.test(value) && !['class', 'return', 'void', 'int', 'string', 'private', 'public', 'new', 'this', 'value'].includes(value);
}
