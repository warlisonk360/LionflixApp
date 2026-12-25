import React, { useEffect, useState } from "react";
import { Alert, Linking } from 'react-native';
import { Panel, PanelText, UpdateButton, UpdateButtonText } from "./style";
import { getAppVersionInfo } from '../../services/api';
import { APP_VERSION_CODE, APP_VERSION_NAME } from '../../services/appVersion';

const FALLBACK_YEAR = 2024;

function VersionControl(): React.JSX.Element {
  const [year, setYear] = useState<number | string>(FALLBACK_YEAR);
  const [updateLink, setUpdateLink] = useState<string | null>(null);
  const [updateMsg, setUpdateMsg] = useState<string | null>(null);

  useEffect(() => {
    let mounted = true;
    (async () => {
      try {
        const info = await getAppVersionInfo({
          version: APP_VERSION_NAME,      // compatibilidade
          versionName: APP_VERSION_NAME,
          versionCode: APP_VERSION_CODE,
        });
        if (!mounted) return;

        const ano = info?.ano;
        if ((typeof ano === 'number' || typeof ano === 'string') && String(ano).trim()) {
          setYear(ano);
        }

        if (info?.link) {
          setUpdateLink(info.link);
          setUpdateMsg(info.msg || 'Nova atualização disponível');
        }
      } catch {
        // fallback seguro: mantém ano hardcoded e não bloqueia o app
      }
    })();
    return () => { mounted = false; };
  }, []);

  const openUpdate = async () => {
    if (!updateLink) return;
    try {
      const supported = await Linking.canOpenURL(updateLink);
      if (!supported) {
        Alert.alert('Atualização', 'Não foi possível abrir o link de atualização.');
        return;
      }
      await Linking.openURL(updateLink);
    } catch {
      Alert.alert('Atualização', 'Falha ao abrir o link de atualização.');
    }
  };

  return (
    <Panel>
      <PanelText>Criado por Warlison Santos {year} - v{APP_VERSION_NAME}</PanelText>
      {updateLink ? (
        <UpdateButton onPress={openUpdate} accessibilityRole="button" accessibilityLabel={updateMsg || 'Abrir atualização'}>
          <UpdateButtonText>{updateMsg || 'Nova atualização disponível'}</UpdateButtonText>
        </UpdateButton>
      ) : null}
    </Panel>
  );
}

export default VersionControl;
