// @girs does not declare workspaceThumbnail.js. These are the parts used by
// this extension in Shell 48-51. This file has no top-level imports so it
// registers a new ambient module instead of augmenting a missing module.
type ClutterActor = import('gi://Clutter').default.Actor;
type MetaWorkspace = import('gi://Meta').default.Workspace;
type ShellBackgroundManager = import(
    'resource:///org/gnome/shell/ui/background.js'
).BackgroundManager;

declare module 'resource:///org/gnome/shell/ui/workspaceThumbnail.js' {
    interface WorkspaceThumbnail {
        _contents: ClutterActor;
        monitorIndex: number;
        // Attached by modRestoreThumbnailsBackground while the mod is enabled.
        _overtueBgManager?: ShellBackgroundManager | null;
        _bgManagerLoadedId?: number;
        _bgManagerChangedId?: number;
        _overtueDestroyId?: number;
        _init(metaWorkspace: MetaWorkspace, monitorIndex: number): void;
        _onDestroy(): void;
        // Narrow GObject signal API used by mods (Shell binds
        // 'destroy' itself in WorkspaceThumbnail._init).
        connect(signal: 'destroy', callback: () => void): number;
        disconnect(handlerId: number): void;
    }
    interface WorkspaceThumbnailConstructor {
        readonly prototype: WorkspaceThumbnail;
        new (...args: never[]): WorkspaceThumbnail;
    }
    const WorkspaceThumbnail: WorkspaceThumbnailConstructor;

    interface ThumbnailsBox {
        _maxThumbnailScale: number;
        _shouldShow: boolean;
        _thumbnails: WorkspaceThumbnail[];
        _updateShouldShow(): void;
        // GObject method omitted by the upstream module typings.
        notify(property: string): void;
    }
    interface ThumbnailsBoxConstructor {
        readonly prototype: ThumbnailsBox;
        new (...args: never[]): ThumbnailsBox;
    }
    const ThumbnailsBox: ThumbnailsBoxConstructor;

    export { WorkspaceThumbnail, ThumbnailsBox };
}
