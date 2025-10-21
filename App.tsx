import React, { useState, useCallback } from 'react';
import JSZip from 'jszip';
import { EditorPanel } from './components/EditorPanel';
import { PreviewPanel } from './components/PreviewPanel';
import { PromptControls } from './components/PromptControls';
import { Header } from './components/Header';
import { generateCode } from './services/geminiService';
import type { Code, EditableFile } from './types';
import { initialCode } from './constants';

const MobilePreviewToggle: React.FC<{ onClick: () => void }> = ({ onClick }) => (
    <button
      onClick={onClick}
      className="lg:hidden fixed bottom-6 right-6 z-20 flex items-center justify-center w-14 h-14 bg-blue-600 text-white rounded-full shadow-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-50 transition-transform transform hover:scale-110"
      aria-label="Show Live Preview"
    >
        <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
        </svg>
    </button>
);


const App: React.FC = () => {
  const [code, setCode] = useState<Code>(initialCode);
  const [prompt, setPrompt] = useState<string>('Create a simple portfolio card with a profile picture, name, title, and social media links. It should have a nice hover effect.');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [isMobilePreviewVisible, setIsMobilePreviewVisible] = useState<boolean>(false);
  
  const handleHtmlContentChange = useCallback((fileId: string, value: string) => {
    setCode(prevCode => ({
        ...prevCode,
        htmlFiles: prevCode.htmlFiles.map(file =>
            file.id === fileId ? { ...file, content: value } : file
        ),
    }));
  }, []);

  const handleCssContentChange = useCallback((fileId: string, value: string) => {
      setCode(prevCode => ({
          ...prevCode,
          cssFiles: prevCode.cssFiles.map(file =>
              file.id === fileId ? { ...file, content: value } : file
          ),
      }));
  }, []);

  const handleFileContentChange = useCallback((fileId: string, value: string) => {
      setCode(prevCode => ({
          ...prevCode,
          files: prevCode.files.map(file =>
              file.id === fileId ? { ...file, content: value } : file
          ),
      }));
  }, []);

  const addHtmlFile = useCallback(() => {
    const newFileName = window.prompt(`Enter new file name:`, 'component.html');
    if (newFileName && newFileName.trim() !== '') {
        const newFile: EditableFile = {
            id: `htmlFiles-${Date.now()}`,
            name: newFileName,
            content: `<!-- ${newFileName} -->\n<div>\n\n</div>`,
        };
        setCode(prevCode => ({
            ...prevCode,
            htmlFiles: [...prevCode.htmlFiles, newFile],
        }));
    }
  }, []);
  
  const addCssFile = useCallback(() => {
    const newFileName = window.prompt(`Enter new file name:`, 'component.css');
    if (newFileName && newFileName.trim() !== '') {
        const newFile: EditableFile = {
            id: `cssFiles-${Date.now()}`,
            name: newFileName,
            content: `/* ${newFileName} */\n`,
        };
        setCode(prevCode => ({
            ...prevCode,
            cssFiles: [...prevCode.cssFiles, newFile],
        }));
    }
  }, []);

  const addFile = useCallback(() => {
    const newFileName = window.prompt(`Enter new file name:`, 'utils.js');
    if (newFileName && newFileName.trim() !== '') {
        const newFile: EditableFile = {
            id: `files-${Date.now()}`,
            name: newFileName,
            content: `// ${newFileName}\n`,
        };
        setCode(prevCode => ({
            ...prevCode,
            files: [...prevCode.files, newFile],
        }));
    }
  }, []);

  const uploadFileHandler = useCallback((file: File, fileType: 'htmlFiles' | 'cssFiles' | 'files') => {
      const reader = new FileReader();
      reader.onload = (e) => {
          const content = e.target?.result as string;
          if (content) {
              const newFile: EditableFile = {
                  id: `${fileType}-${Date.now()}-${file.name}`,
                  name: file.name,
                  content: content,
              };
              setCode(prevCode => ({
                  ...prevCode,
                  [fileType]: [...(prevCode[fileType] as EditableFile[]), newFile],
              }));
          }
      };
      reader.readAsText(file);
  }, []);

  const uploadHtmlFile = useCallback((file: File) => uploadFileHandler(file, 'htmlFiles'), [uploadFileHandler]);
  const uploadCssFile = useCallback((file: File) => uploadFileHandler(file, 'cssFiles'), [uploadFileHandler]);
  const uploadFile = useCallback((file: File) => uploadFileHandler(file, 'files'), [uploadFileHandler]);

  const deleteHtmlFile = useCallback((fileId: string) => {
    if (window.confirm('Are you sure you want to delete this file? This action cannot be undone.')) {
        setCode(prevCode => ({
            ...prevCode,
            htmlFiles: prevCode.htmlFiles.filter(file => file.id !== fileId),
        }));
    }
  }, []);

  const deleteCssFile = useCallback((fileId: string) => {
    if (window.confirm('Are you sure you want to delete this file? This action cannot be undone.')) {
        setCode(prevCode => ({
            ...prevCode,
            cssFiles: prevCode.cssFiles.filter(file => file.id !== fileId),
        }));
    }
  }, []);

  const deleteFile = useCallback((fileId: string) => {
    if (window.confirm('Are you sure you want to delete this file? This action cannot be undone.')) {
        setCode(prevCode => ({
            ...prevCode,
            files: prevCode.files.filter(file => file.id !== fileId),
        }));
    }
  }, []);

  const renameFileHandler = useCallback((fileId: string, newName: string, fileType: 'htmlFiles' | 'cssFiles' | 'files') => {
    if (!newName || newName.trim() === '') return;
    setCode(prevCode => ({
        ...prevCode,
        [fileType]: (prevCode[fileType] as EditableFile[]).map(file =>
            file.id === fileId ? { ...file, name: newName.trim() } : file
        ),
    }));
  }, []);

  const renameHtmlFile = useCallback((fileId: string, newName: string) => renameFileHandler(fileId, newName, 'htmlFiles'), [renameFileHandler]);
  const renameCssFile = useCallback((fileId: string, newName: string) => renameFileHandler(fileId, newName, 'cssFiles'), [renameFileHandler]);
  const renameFile = useCallback((fileId: string, newName: string) => renameFileHandler(fileId, newName, 'files'), [renameFileHandler]);

  const addAsset = useCallback(async (file: File) => {
    const reader = new FileReader();
    reader.onload = (e) => {
        const newAsset: EditableFile = {
            id: `asset-${Date.now()}-${file.name}`,
            name: file.name,
            content: e.target?.result as string, // Base64 Data URL
        };
        setCode(prevCode => ({
            ...prevCode,
            assets: [...prevCode.assets, newAsset],
        }));
    };
    reader.readAsDataURL(file);
  }, []);

  const deleteAsset = useCallback((assetId: string) => {
    setCode(prevCode => ({
        ...prevCode,
        assets: prevCode.assets.filter(asset => asset.id !== assetId),
    }));
  }, []);


  const handleGenerateCode = async () => {
    if (!prompt) {
      setError('Please enter a prompt.');
      return;
    }
    setIsLoading(true);
    setError(null);
    try {
      const result = await generateCode(prompt);
      
      const mapFiles = (files: {name: string, content: string}[], prefix: string): EditableFile[] => 
        (files || []).map((file, index) => ({
          ...file,
          id: `${prefix}-${Date.now()}-${index}`,
      }));

      // Keep existing assets, as the AI doesn't generate them
      setCode(prevCode => ({
        ...prevCode,
        htmlFiles: mapFiles(result.htmlFiles, 'html'),
        cssFiles: mapFiles(result.cssFiles, 'css'),
        files: mapFiles(result.files, 'file'),
      }));

    } catch (err) {
      console.error(err);
      setError('Failed to generate code. Please check your API key and try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleDownloadProject = useCallback(() => {
    try {
        const zip = new JSZip();

        code.htmlFiles.forEach(file => zip.file(file.name, file.content));
        code.cssFiles.forEach(file => zip.file(file.name, file.content));
        code.files.forEach(file => zip.file(file.name, file.content));
        
        if (code.assets.length > 0) {
            const assetsFolder = zip.folder("assets");
            if (assetsFolder) {
                code.assets.forEach(asset => {
                    const base64Data = asset.content.split(',')[1];
                    if (base64Data) {
                        assetsFolder.file(asset.name, base64Data, { base64: true });
                    }
                });
            }
        }

        zip.generateAsync({ type: 'blob' }).then((blob: Blob) => {
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = 'project.zip';
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
            URL.revokeObjectURL(url);
        }).catch((err: Error) => {
            console.error("Failed to generate zip file:", err);
            setError("An error occurred while creating the zip file.");
        });
    } catch (err) {
        console.error("Failed to initialize JSZip or create zip:", err);
        setError("Could not download project. An unexpected error occurred.");
    }
}, [code]);

  return (
    <div className="flex flex-col h-screen bg-gray-900 text-gray-200 font-sans">
      <Header onDownload={handleDownloadProject} />
      <main className="flex-grow grid grid-cols-1 lg:grid-cols-2 gap-4 p-4 overflow-hidden">
        <div className="flex flex-col gap-4 overflow-hidden">
          <PromptControls 
            prompt={prompt}
            setPrompt={setPrompt}
            onGenerate={handleGenerateCode}
            isLoading={isLoading}
            error={error}
          />
          <EditorPanel 
            code={code} 
            onHtmlContentChange={handleHtmlContentChange}
            onCssContentChange={handleCssContentChange}
            onFileContentChange={handleFileContentChange}
            onAddHtmlFile={addHtmlFile}
            onAddCssFile={addCssFile}
            onAddFile={addFile}
            onUploadHtmlFile={uploadHtmlFile}
            onUploadCssFile={uploadCssFile}
            onUploadFile={uploadFile}
            onDeleteHtmlFile={deleteHtmlFile}
            onDeleteCssFile={deleteCssFile}
            onDeleteFile={deleteFile}
            onRenameHtmlFile={renameHtmlFile}
            onRenameCssFile={renameCssFile}
            onRenameFile={renameFile}
            onAddAsset={addAsset}
            onDeleteAsset={deleteAsset}
          />
        </div>
        <div className="hidden lg:flex overflow-hidden h-full">
           <PreviewPanel code={code} />
        </div>
        
        {isMobilePreviewVisible && (
            <div className="lg:hidden fixed inset-0 z-30 bg-gray-900">
                <PreviewPanel code={code} onClose={() => setIsMobilePreviewVisible(false)} />
            </div>
        )}
      </main>
      {!isMobilePreviewVisible && <MobilePreviewToggle onClick={() => setIsMobilePreviewVisible(true)} />}
    </div>
  );
};

export default App;