import React from 'react';
import { Image, StyleSheet, FlatList, TouchableOpacity } from 'react-native';
import { Box } from '@/components/common/Layout/Box';
import { Text } from '@/components/common/Text/Text';
import { useTheme } from '@react-navigation/native';
import { useTranslation } from 'react-i18next';
import type { RecentNewsItem } from '../api/getRecentNews';

type SectionProps = {
  data: RecentNewsItem[];
  onPressItem?: () => void;
  onPressSeeAll?: () => void;
  title?: string;
};

export const RecentNewsSection: React.FC<SectionProps> = ({
  data,
  onPressSeeAll,
  title,
}) => {
  const { colors } = useTheme();
  const { t } = useTranslation('home');
  return (
    <Box>
      {title && (
        <Box
          flexDirection='row'
          alignItems='center'
          justifyContent='space-between'
          marginY={15}
        >
          <Text fontSize={18} fontWeight='semibold'>
            {title}
          </Text>
          <Box onPress={onPressSeeAll} accessibilityRole='button'>
            <Text
              fontSize={16}
              fontWeight='semibold'
              color={colors.primary}
            >{`${t('seeAll')}`}</Text>
          </Box>
        </Box>
      )}
      <FlatList
        data={data}
        keyExtractor={it => it.id}
        scrollEnabled={false}
        ItemSeparatorComponent={() => <Box height={10} />}
        renderItem={({ item }) => (
          <Box
            backgroundColor={colors.card}
            padding={10}
            paddingY={16}
            borderRadius={10}
          >
            <TouchableOpacity
              activeOpacity={0.85}
              accessibilityRole='button'
              style={styles.item}
            >
              <Image
                source={{ uri: item.imageUrl }}
                style={styles.thumb}
                accessibilityLabel={item.title}
              />

              <Box flex={1} justifyContent={'center'}>
                <Text
                  numberOfLines={2}
                  fontSize={14}
                  fontWeight='semibold'
                  style={styles.title}
                >
                  {item.title}
                </Text>
                <Box flexDirection='row' alignItems='center'>
                  <Text fontSize={12} color={colors.textSecondary}>
                    {item.timeText}
                  </Text>
                  <Box
                    width={4}
                    height={4}
                    borderRadius={2}
                    backgroundColor={colors.textSecondary}
                    mx={6}
                  />
                  <Text fontSize={12} color={colors.textSecondary}>
                    {item.timeText}
                  </Text>
                  {item.category ? (
                    <>
                      <Box
                        width={4}
                        height={4}
                        borderRadius={2}
                        backgroundColor={colors.textSecondary}
                        mx={6}
                      />
                      <Text fontSize={12} color={colors.textSecondary}>
                        {item.category}
                      </Text>
                    </>
                  ) : null}
                </Box>
              </Box>
            </TouchableOpacity>
          </Box>
        )}
      />
    </Box>
  );
};

const styles = StyleSheet.create({
  item: {
    flexDirection: 'row',
    gap: 12,
  },
  thumb: {
    width: 96,
    height: 72,
    borderRadius: 10,
  },
  title: {
    marginBottom: 8,
  },
});
