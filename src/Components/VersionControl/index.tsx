import React, { useEffect, useState } from 'react';
import { Alert, Linking, Platform } from 'react-native';
import { Panel, PanelText, UpdateButton, UpdateButtonText } from './style';
import { getAppVersionInfo } from '../../services/api';
import { APP_VERSION_NAME } from '../../services/appVersion';

const FALLBACK_YEAR = 2024;

function VersionControl(): React.JSX.Element {
  const [year, setYear] = useState<number | string>(FALLBACK_YEAR);
  const [updateLink, setUpdateLink] = useState<string | null>(null);
  const [updateMsg, setUpdateMsg] = useState<string | null>(null);

  useEffect(() => {
    let mounted = true;
    (async () => {
      try {
        const info = await getAppVersionInfo();
        if (!mounted) {return;}

        const releaseYear = info?.release_year;
        if ((typeof releaseYear === 'number' || typeof releaseYear === 'string') && String(releaseYear).trim()) {
          setYear(releaseYear);
        }

        if (info?.update_available && info?.download_url) {
          setUpdateLink(info.download_url);
          const latest = info.latest_version ? ` (v${info.latest_version})` : '';
          setUpdateMsg(info.message || `Nova atualização disponível${latest}`);
        }
      } catch {
        // fallback seguro: mantém ano hardcoded e não bloqueia o app
      }
    })();
    return () => {
      mounted = false;
    };
  }, []);

  const openUpdate = async () => {
    if (!updateLink) {return;}
    try {
      await Linking.openURL(updateLink);
    } catch {
      Alert.alert('Atualização', 'Não foi possível abrir o link de atualização.');
    }
  };

  return (
    <Panel>
      <PanelText>
        Criado por Warlison Santos {year} - v{APP_VERSION_NAME}{Platform.isTV ? ' TV' : ''}
      </PanelText>
      {updateLink ? (
        <UpdateButton onPress={openUpdate} accessibilityRole="button" accessibilityLabel={updateMsg || 'Abrir atualização'}>
          <UpdateButtonText>{updateMsg || 'Nova atualização disponível'}</UpdateButtonText>
        </UpdateButton>
      ) : null}
    </Panel>
  );
}

export default VersionControl;
