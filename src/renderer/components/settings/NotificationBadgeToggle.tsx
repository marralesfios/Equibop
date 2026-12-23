/*
 * Vesktop, a desktop app aiming to give you a snappier Discord Experience
 * Copyright (c) 2023 Vendicated and Vencord contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import { setBadge } from "renderer/appBadge";

import { SettingsComponent } from "./Settings";
import { VesktopSettingsSwitch } from "./VesktopSettingsSwitch";

export const NotificationBadgeToggle: SettingsComponent = ({ settings }) => {
    return (
        <>
            <VesktopSettingsSwitch
                title="Notification Badge"
                description="Show a mention badge on the app window and/or tray icon"
                value={settings.appBadge}
                onChange={v => {
                    settings.appBadge = v;
                    if (v) setBadge();
                    else{
                        VesktopNative.app.setBadgeCount(0);
                        VesktopNative.app.setTrayHasUnreads(false);
                    }
                }}
            />
            {settings.appBadge && (
                <VesktopSettingsSwitch
                    title="Window Badge Only for Mentions"
                    description="Show badge on the window icon only for pings/mentions, not for unread messages"
                    value={settings.badgeOnlyForMentions}
                    onChange={v => {
                        settings.badgeOnlyForMentions = v;
                        setBadge();
                    }}
                />
            )}
            {settings.appBadge && (
                <VesktopSettingsSwitch
                    title="Tray Icon Only for Mentions"
                    description="Add notification dot on the tray icon only for pings/mentions, not for unread messages"
                    value={settings.trayIconOnlyForMentions}
                    onChange={v => {
                        settings.trayIconOnlyForMentions = v;
                        setBadge();
                    }}
                />
            )}
        </>
    );
};
