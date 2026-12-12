// ============================================
// IRONYARD - Select Component
// ============================================

import React from 'react';
import { View, Text, StyleSheet, Pressable, Modal, FlatList, Animated, TextInput } from 'react-native';
import { useTheme } from '@/hooks/useTheme';
import { spacing, radius } from '@/styles/theme';

const shadows = {
  lg: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.15,
    shadowRadius: 16,
    elevation: 8,
  },
};

interface SelectOption {
  value: string;
  label: string;
  disabled?: boolean;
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
}: SelectProps) => {
  const { colors, spacing, radius, typography } = useTheme();
  const [expanded, setExpanded] = React.useState(false);
  const [searchText, setSearchText] = React.useState('');
  const [anim] = React.useState(new Animated.Value(0));

  const filteredOptions = options.filter((opt) =>
    opt.label.toLowerCase().includes(searchText.toLowerCase())
  );

  const selectedOption = options.find((opt) => opt.value === value);

  const hasError = !!error;
  const borderColor = hasError ? colors.destructive : expanded ? colors.primary : colors.border;

  const toggleExpanded = () => {
    if (!disabled) {
      setExpanded(!expanded);
      Animated.timing(anim, {
        toValue: expanded ? 0 : 1,
        duration: 150,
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
          backgroundColor: value === item.value ? colors.primary : 'transparent',
          opacity: item.disabled ? 0.5 : 1,
        },
      ]}
    >
      <Text
        style={[
          styles.optionText,
          {
            color: value === item.value ? colors.primaryForeground : colors.foreground,
            fontFamily: typography.fontFamily.mono,
            fontSize: typography.fontSize.md,
          },
        ]}
      >
        {item.label}
      </Text>
    </Pressable>
  );

  return (
    <View style={[styles.container, fullWidth && styles.fullWidth]}>
      {label && (
        <Text
          style={[
            styles.label,
            { color: hasError ? colors.destructive : colors.mutedForeground, fontFamily: typography.fontFamily.mono, fontSize: typography.fontSize.xs },
          ]}
        >
          {label}
        </Text>
      )}
      <Pressable
        onPress={toggleExpanded}
        style={[
          styles.trigger,
          {
            borderColor,
            borderWidth: expanded || hasError ? 2 : 1,
            backgroundColor: disabled ? colors.muted : 'transparent',
            borderRadius: radius.md,
            minHeight: 48,
            paddingHorizontal: spacing[3],
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
          },
        ]}
      >
        <Text
          style={[
            styles.triggerText,
            {
              color: value ? colors.foreground : colors.mutedForeground,
              fontFamily: typography.fontFamily.mono,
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
                { maxHeight: maxHeight, borderRadius: radius.lg, backgroundColor: colors.card, ...shadows.lg },
              ]}
            >
              {searchable && (
                <View style={styles.searchWrapper}>
                  <TextInput
                    placeholder="Search..."
                    value={searchText}
                    onChangeText={setSearchText}
                    style={styles.searchInput}
                    placeholderTextColor={colors.mutedForeground}
                  />
                </View>
              )}
              <FlatList
                data={filteredOptions}
                renderItem={renderOption}
                keyExtractor={(item) => item.value}
                contentContainerStyle={styles.listContent}
              />
              {filteredOptions.length === 0 && (
                <View style={styles.emptyState}>
                  <Text style={[styles.emptyText, { color: colors.mutedForeground, fontFamily: typography.fontFamily.mono }]}>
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
            { color: error ? colors.destructive : colors.mutedForeground, fontFamily: typography.fontFamily.mono, fontSize: typography.fontSize.xs },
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
  fullWidth: {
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
    fontSize: 10,
    color: '#888',
    marginLeft: 8,
  },
  modalOverlay: {
    flex: 1,
    justifyContent: 'flex-start',
    paddingTop: 100,
    paddingHorizontal: 16,
  },
  dropdown: {
    width: '100%',
    borderWidth: 1,
    borderColor: '#333',
    overflow: 'hidden',
  },
  searchWrapper: {
    padding: spacing[3],
    borderBottomWidth: 1,
    borderColor: '#333',
  },
  searchInput: {
    marginBottom: 0,
  },
  listContent: {
    paddingVertical: spacing[2],
  },
  option: {
    paddingVertical: spacing[3],
    paddingHorizontal: spacing[3],
  },
  optionText: {
    includeFontPadding: false,
  },
  emptyState: {
    padding: spacing[4],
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