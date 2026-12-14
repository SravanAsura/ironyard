// ============================================
// IRONYARD - Aurora Command Select Component
// Premium dark surfaces, amber brand, Manrope typography
// ============================================

import React from 'react';
import { View, Text, StyleSheet, Pressable, Modal, FlatList, Animated, TextInput, Easing } from 'react-native';
import { useTheme } from '@/hooks/useTheme';

interface SelectOption {
  value: string;
  label: string;
  disabled?: boolean;
  icon?: React.ReactNode;
}

interface SelectProps {
  label?: string;
  placeholder?: string;
  options: SelectOption[];
  value?: string;
  onChange: (value: string) => void;
  error?: string;
  helperText?: string;
  fullWidth?: boolean;
  disabled?: boolean;
  searchable?: boolean;
  maxHeight?: number;
  containerStyle?: any;
  style?: any;
}

export const Select = ({
  label,
  placeholder = 'Select an option',
  options,
  value,
  onChange,
  error,
  helperText,
  fullWidth = true,
  disabled = false,
  searchable = false,
  maxHeight = 300,
  containerStyle,
  style,
}: SelectProps) => {
  const { colors, spacing, radius, typography, animation, easing, elevation } = useTheme();
  const [expanded, setExpanded] = React.useState(false);
  const [searchText, setSearchText] = React.useState('');
  const [anim] = React.useState(new Animated.Value(0));

  const filteredOptions = options.filter((opt) =>
    opt.label.toLowerCase().includes(searchText.toLowerCase())
  );

  const selectedOption = options.find((opt) => opt.value === value);

  const hasError = !!error;
  const borderColor = hasError ? colors.danger : expanded ? colors.caution : colors.border;

  const toggleExpanded = () => {
    if (!disabled) {
      setExpanded(!expanded);
      Animated.timing(anim, {
        toValue: expanded ? 0 : 1,
        duration: animation.fast,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: false,
      }).start();
    }
  };

  const handleSelect = (optionValue: string) => {
    onChange(optionValue);
    setExpanded(false);
    setSearchText('');
  };

  const renderOption = ({ item }: { item: SelectOption }) => (
    <Pressable
      onPress={() => !item.disabled && handleSelect(item.value)}
      style={[
        styles.option,
        {
          backgroundColor: item.disabled ? colors.bgElevated : 'transparent',
          opacity: item.disabled ? 0.5 : 1,
        },
      ]}
    >
      <View style={styles.optionContent}>
        {item.icon && <View style={styles.optionIcon}>{item.icon}</View>}
        <Text
          style={[
            styles.optionText,
            {
              color: item.disabled ? colors.textMuted : colors.textPrimary,
              fontFamily: typography.fontFamily.sans,
              fontSize: typography.fontSize.md,
              fontWeight: item.disabled ? typography.fontWeight.normal : typography.fontWeight.medium,
            },
          ]}
        >
          {item.label}
        </Text>
        {selectedOption?.value === item.value && !item.disabled && (
          <Text style={[styles.checkmark, { color: colors.caution }]}>✓</Text>
        )}
      </View>
    </Pressable>
  );

  return (
    <View style={[styles.container, containerStyle]}>
      {label && (
        <Text
          style={[
            styles.label,
            {
              color: hasError ? colors.danger : colors.textMuted,
              fontFamily: typography.fontFamily.sans,
              fontSize: typography.fontSize.xs,
            },
          ]}
        >
          {label}
        </Text>
      )}
      <Pressable
        onPress={toggleExpanded}
        style={[
          styles.trigger,
          style,
          {
            borderColor,
            borderWidth: expanded || hasError ? 2 : 1,
            backgroundColor: disabled ? colors.bgElevated : colors.bgElevated,
            borderRadius: radius.md,
            minHeight: 48,
            paddingHorizontal: spacing[4],
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
            ...elevation.level1,
          },
        ]}
      >
        <Text
          style={[
            styles.triggerText,
            {
              color: value ? colors.textPrimary : colors.textMuted,
              fontFamily: typography.fontFamily.sans,
              fontSize: typography.fontSize.md,
            },
          ]}
        >
          {selectedOption?.label || placeholder}
        </Text>
        <Animated.View
          style={[
            styles.chevron,
            { transform: [{ rotate: expanded ? '180deg' : '0deg' }] },
          ]}
        >
          ▼
        </Animated.View>
      </Pressable>

      {expanded && (
        <Modal transparent animationType="fade" visible={expanded} onRequestClose={() => setExpanded(false)}>
          <Pressable onPress={() => setExpanded(false)} style={styles.modalOverlay}>
            <Animated.View
              style={[
                styles.dropdown,
                {
                  maxHeight: maxHeight,
                  borderRadius: radius.lg,
                  backgroundColor: colors.bgElevated,
                  ...elevation.level3,
                  borderWidth: 1,
                  borderColor: colors.border,
                },
              ]}
            >
              {searchable && (
                <View style={styles.searchWrapper}>
                  <TextInput
                    placeholder="Search..."
                    value={searchText}
                    onChangeText={setSearchText}
                    style={[
                      styles.searchInput,
                      {
                        color: colors.textPrimary,
                        fontFamily: typography.fontFamily.sans,
                        fontSize: typography.fontSize.md,
                        backgroundColor: colors.bgElevated,
                        borderColor: colors.border,
                        borderWidth: 1,
                        borderRadius: radius.sm,
                        paddingHorizontal: spacing[3],
                        paddingVertical: spacing[2],
                      },
                    ]}
                  />
                </View>
              )}
              <FlatList
                data={filteredOptions}
                renderItem={renderOption}
                keyExtractor={(item) => item.value}
                contentContainerStyle={styles.listContent}
                showsVerticalScrollIndicator={false}
              />
              {filteredOptions.length === 0 && (
                <View style={styles.emptyState}>
                  <Text
                    style={[
                      styles.emptyText,
                      {
                        color: colors.textMuted,
                        fontFamily: typography.fontFamily.sans,
                      },
                    ]}
                  >
                    {searchText ? 'No matches found' : 'No options available'}
                  </Text>
                </View>
              )}
            </Animated.View>
          </Pressable>
        </Modal>
      )}

      {(error || helperText) && (
        <Text
          style={[
            styles.helperText,
            {
              color: error ? colors.danger : colors.textMuted,
              fontFamily: typography.fontFamily.sans,
              fontSize: typography.fontSize.xs,
            },
          ]}
        >
          {error || helperText}
        </Text>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    gap: 6,
    width: '100%',
  },
  label: {
    marginBottom: 2,
  },
  trigger: {
    width: '100%',
  },
  triggerText: {
    flex: 1,
    includeFontPadding: false,
  },
  chevron: {
    fontSize: 14,
    color: '#F59E0B',
    marginLeft: 8,
  },
  modalOverlay: {
    flex: 1,
    justifyContent: 'flex-start',
    paddingTop: 100,
    paddingHorizontal: 16,
    backgroundColor: 'rgba(0, 0, 0, 0.6)',
  },
  dropdown: {
    width: '100%',
    maxHeight: 300,
    overflow: 'hidden',
  },
  searchWrapper: {
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#2a2a2a',
  },
  searchInput: {
    marginBottom: 0,
  },
  listContent: {
    paddingVertical: 8,
  },
  option: {
    paddingVertical: 14,
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#1a1a1a',
  },
  optionContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  optionIcon: {
    marginRight: 12,
  },
  optionText: {
    includeFontPadding: false,
  },
  checkmark: {
    marginLeft: 8,
    fontSize: 16,
    fontWeight: 'bold',
  },
  emptyState: {
    padding: 24,
    alignItems: 'center',
  },
  emptyText: {
    includeFontPadding: false,
  },
  helperText: {
    marginTop: 4,
    includeFontPadding: false,
  },
});