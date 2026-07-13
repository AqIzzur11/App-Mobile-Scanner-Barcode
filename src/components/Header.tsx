import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { Image, Text, TouchableOpacity, View } from 'react-native';
import { UserData } from '../types/user';

interface Props {
  user: UserData | null;
  onOpenSetting: () => void;
}

export default function Header({ user, onOpenSetting }: Props) {
  return (
    <View
      style={{
        flexDirection: 'row',
        padding: 10,
        justifyContent: 'space-between',
        alignItems: 'center',
      }}
    >
      <View style={{ flexDirection: 'row', alignItems: 'center' }}>
        {user && (
          <>
            <Image
              source={require('../../assets/images/icon_user.png')}
              style={{ width: 30, height: 30, borderRadius: 15, marginRight: 10 }}
            />
            <Text style={{ fontWeight: 'bold' }}>{user.nama}</Text>
          </>
        )}
      </View>

      <TouchableOpacity onPress={onOpenSetting} style={{ marginTop: 5, marginRight: 5, backgroundColor: '#eee', padding: 5, borderRadius: 8 }}>
        <Ionicons name="cog-outline" size={30} color="#000" />
      </TouchableOpacity>
    </View>
  );
}
