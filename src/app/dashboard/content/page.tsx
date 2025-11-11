
'use client';

export default function ContentPage() {
  return (
    <div className="flex flex-col h-full">
      <div className="p-4 border-b">
        <h1 className="text-2xl font-bold">Homepage Preview</h1>
        <p className="text-sm text-muted-foreground">This is a live preview of your homepage. Any changes you publish will be reflected here.</p>
      </div>
      <div className="flex-1 w-full h-full">
        <iframe
          src="/"
          className="w-full h-full border-0"
          title="Homepage Preview"
          sandbox="allow-scripts allow-same-origin"
        />
      </div>
    </div>
  );
}
