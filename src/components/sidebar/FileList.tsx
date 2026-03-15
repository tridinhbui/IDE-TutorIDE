interface FileEntry {
  name: string
  path: string
  isDirectory: boolean
}

interface Props {
  files: FileEntry[]
  onOpenFile: (filePath: string, fileName: string) => void
}

export function FileList({ files, onOpenFile }: Props) {
  return (
    <div className="border-t border-cockpit-border/40 py-1">
      {files.map((file) => (
        <button
          key={file.path}
          onClick={() => {
            if (!file.isDirectory) onOpenFile(file.path, file.name)
          }}
          className="w-full flex items-center gap-2 px-4 py-1 text-left text-[12px] text-cockpit-text-dim hover:text-cockpit-text hover:bg-cockpit-border/20 transition-colors"
        >
          <span className="text-[10px]">{file.isDirectory ? '[' : '-'}</span>
          <span className="truncate">{file.name}</span>
        </button>
      ))}
    </div>
  )
}
