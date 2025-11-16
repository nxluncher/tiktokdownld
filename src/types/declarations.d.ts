declare module 'react-native-vector-icons/MaterialCommunityIcons' {
  import { Component } from 'react';
  import { TextProps } from 'react-native';

  export interface IconProps extends TextProps {
    name: string;
    size?: number;
    color?: string;
  }

  export default class Icon extends Component<IconProps> {}
}

declare module 'react-native-fs' {
  export const DownloadDirectoryPath: string;
  export const DocumentDirectoryPath: string;
  
  export interface DownloadFileOptions {
    fromUrl: string;
    toFile: string;
  }
  
  export interface DownloadResult {
    jobId: number;
    statusCode: number;
    bytesWritten: number;
  }
  
  export interface DownloadBeginCallbackResult {
    jobId: number;
    statusCode: number;
    contentLength: number;
    headers: { [key: string]: string };
  }
  
  export interface DownloadProgressCallbackResult {
    jobId: number;
    contentLength: number;
    bytesWritten: number;
  }
  
  export interface DownloadResultPromise {
    jobId: number;
    promise: Promise<DownloadResult>;
  }
  
  export function downloadFile(options: DownloadFileOptions): DownloadResultPromise;
  export function exists(path: string): Promise<boolean>;
  export function unlink(path: string): Promise<void>;
  export function readDir(path: string): Promise<any[]>;
}

declare module 'react-native-video';
declare module 'react-native-share';
declare module 'react-native-permissions';
