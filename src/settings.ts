import { PluginSettingTab, type SettingDefinitionItem, type Setting } from 'obsidian';
import { sponsorsSettingItems, proNoticeKind, renderProValueCard } from './license/github-obsidian';
import { PRO_UI } from './pro';
import type BasesRowDeltasPlugin from './main';
import { helloSettingItems } from './hello/settings';

export class BasesRowDeltasSettingTab extends PluginSettingTab {
	plugin: BasesRowDeltasPlugin;
	constructor(app: ConstructorParameters<typeof PluginSettingTab>[0], plugin: BasesRowDeltasPlugin) {
		super(app, plugin);
		this.plugin = plugin;
	}
	getSettingDefinitions(): SettingDefinitionItem[] {
		// The product rows, then the "More from NoteMods" card (packages/hello).
		return [...this.productSettingDefinitions(), ...helloSettingItems()];
	}

	productSettingDefinitions(): SettingDefinitionItem[] {
		const items = this.plugin.pro ? sponsorsSettingItems(this.plugin.pro, PRO_UI) : [];
		return [{ name: 'Pro catalog value', visible: () => !this.plugin.pro || proNoticeKind(this.plugin.pro) === 'pitch', render: (setting: Setting) => { setting.settingEl.empty(); renderProValueCard(setting.settingEl, { pluginId: 'bases-row-deltas', surface: 'settings', detail: PRO_UI.proSummary }); } }, ...items.flatMap((item) => 'type' in item && item.type === 'group' ? item.items ?? [] : [item])];
	}
}
