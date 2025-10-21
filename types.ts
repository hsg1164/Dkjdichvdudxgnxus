export interface EditableFile {
  id: string;
  name: string;
  content: string;
}

export interface Code {
  htmlFiles: EditableFile[];
  cssFiles: EditableFile[];
  files: EditableFile[];
  assets: EditableFile[];
}