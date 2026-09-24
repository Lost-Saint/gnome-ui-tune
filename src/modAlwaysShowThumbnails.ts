import * as Main from 'resource:///org/gnome/shell/ui/main.js';
import { InjectionManager } from 'resource:///org/gnome/shell/extensions/extension.js';
import { ThumbnailsBox } from 'resource:///org/gnome/shell/ui/workspaceThumbnail.js';
import { Mod } from './mod.js';

export default class AlwaysShowThumbnailsMod extends Mod {
    private injectionManager: InjectionManager | null = null;

    override enable(): void {
        const injectionManager = new InjectionManager();
        this.injectionManager = injectionManager;
        injectionManager.overrideMethod(
            ThumbnailsBox.prototype,
            '_updateShouldShow',
            () => {
                return function (this: ThumbnailsBox): void {
                    if (!this._shouldShow) {
                        this._shouldShow = true;
                        this.notify('should-show');
                    }
                };
            },
        );
        this.updateAllThumbnailsBoxes();
    }

    override disable(): void {
        this.injectionManager?.clear();
        this.injectionManager = null;
        this.updateAllThumbnailsBoxes();
    }

    // Re-run visibility evaluation on every live box so the change
    // takes effect immediately. Under enable() the override forces
    // shown; under disable() the restored original recomputes from
    // the workspace count, so a single workspace hides its strip
    // right away instead of lingering until the next workspace
    // change. Traversal mirrors modRestoreThumbnailsBackground:
    // primary box on controls plus secondary-monitor boxes.
    private updateAllThumbnailsBoxes(): void {
        const controls = Main.overview?._overview?.controls;
        controls?._thumbnailsBox?._updateShouldShow();

        for (const view of controls?._workspacesDisplay?._workspacesViews ??
            []) {
            view?._thumbnails?._updateShouldShow();
        }
    }
}
