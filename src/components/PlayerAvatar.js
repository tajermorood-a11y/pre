// src/components/PlayerAvatar.js
// Dumb component: يعرض صورة أفاتار مستخدم بأي حجم — يُستخدم بلوحة المتصدرين وغيرها

import React from "react";
import { Image, StyleSheet, View } from "react-native";
import { colors } from "../theme/colors";
import { getAvatarSource } from "../theme/avatars";

export default function PlayerAvatar({ avatarId, size = 40, ringColor }) {
  return (
    <View style={[
      styles.ring,
      { width: size + 4, height: size + 4, borderRadius: (size + 4) / 2 },
      ringColor && { borderColor: ringColor, borderWidth: 2 },
    ]}>
      <Image
        source={getAvatarSource(avatarId)}
        style={{ width: size, height: size, borderRadius: size / 2 }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  ring: {
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: colors.secondary,
  },
});
