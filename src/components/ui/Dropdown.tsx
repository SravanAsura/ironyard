// ============================================
// IRONYARD - Aurora Command Dropdown Component
// Premium dark surfaces, amber brand, Manrope typography
// ============================================

import React from 'react';
import { View, StyleSheet, Text, TouchableOpacity, Animated, Modal, FlatList, TextInput, Keyboard, Platform, Dimensions, Easing } from 'react-native';
import { useTheme } from '@/hooks/useTheme';

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');

interface DropdownOption {
  label: string;
  value: string;
  icon?: React.ReactNode;
  disabled?: boolean;
}

interface DropdownProps {
  options: DropdownOption[];
  value?: string;
  placeholder?: string;
  onChange: (value: string, label: string) => void;
  disabled?: boolean;
  searchable?: boolean;
  label?: string;
  error?: string;
  helperText?: string;
  style?: any;
  dropdownStyle?: any;
  itemStyle?: any;
  maxHeight?: number;
  renderItem?: (option: DropdownOption, isSelected: boolean) => React.ReactNode;
}

export const Dropdown = ({
  options,
  value,
  placeholder = 'Select an option',
  onChange,
  disabled = false,
  searchable = false,
  label,
  error,
  helperText,
  style,
  dropdownStyle,
  itemStyle,
  maxHeight = 300,
  renderItem,
}: DropdownProps) => {
  const { colors, spacing, radius, shadows, elevation, animation, easing, interactions, typography } = useTheme();
  const [isOpen, setIsOpen] = React.useState(false);
  const [searchText, setSearchText] = React.useState('');
  const [filteredOptions, setFilteredOptions] = React.useState(options);
  const opacity = React.useRef(new Animated.Value(0)).current;
  const translateY = React.useRef(new Animated.Value(10)).current;

  React.useEffect(() => {
    setFilteredOptions(options);
  }, [options]);

  React.useEffect(() => {
    if (searchable) {
      const filtered = options.filter(
        (opt) => opt.label.toLowerCase().includes(searchText.toLowerCase())
      );
      setFilteredOptions(filtered);
    }
  }, [searchText, options, searchable]);

  const openDropdown = () => {
    if (disabled) return;
    setIsOpen(true);
    Animated.parallel([
      Animated.timing(opacity, { toValue: 1, duration: animation.fast, easing: Easing.out(Easing.cubic), useNativeDriver: true }),
      Animated.timing(translateY, { toValue: 0, duration: animation.fast, easing: Easing.out(Easing.cubic), useNativeDriver: true }),
    ]).start();
  };

  const closeDropdown = () => {
    Animated.parallel([
      Animated.timing(opacity, { toValue: 0, duration: animation.fast, easing: Easing.in(Easing.cubic), useNativeDriver: true }),
      Animated.timing(translateY, { toValue: 10, duration: animation.fast, easing: Easing.in(Easing.cubic), useNativeDriver: true }),
    ]).start(() => {
      setIsOpen(false);
      setSearchText('');
      setFilteredOptions(options);
    });
  };

  const handleSelect = (option: DropdownOption) => {
    if (option.disabled) return;
    onChange(option.value, option.label);
    closeDropdown();
  };

  const selectedOption = options.find((opt) => opt.value === value);

  return (
    <View style={[styles.container, style]}>
      {label && (
        <Text style={[
          styles.label,
          { color: colors.text, fontFamily: 'Manrope_600SemiBold', fontSize: 14, fontWeight: '600' }
        ]}>
          {label}
        </Text>
      )}
      <TouchableOpacity
        style={[
          styles.trigger,
          {
            backgroundColor: colors.surface,
            borderWidth: error ? 2 : 1,
            borderColor: error ? colors.danger : isOpen ? colors.caution : colors.border,
            borderRadius: radius.lg,
            paddingHorizontal: spacing[4],
            paddingVertical: spacing[3],
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
            minHeight: 52,
            ...elevation.level1,
          },
        ]}
        onPress={openDropdown}
        disabled={disabled}
      >
        <Text style={[
          styles.triggerText,
          {
            color: value ? colors.textPrimary : colors.textMuted,
            fontFamily: 'Manrope_500Medium',
            fontSize: 16,
            fontWeight: '500',
            flex: 1,
          },
        ]}>
          {value ? selectedOption?.label : placeholder}
        </Text>
        <Animated.View
          style={[
            styles.chevron,
            {
              transform: [{ rotate: isOpen ? '180deg' : '0deg' }],
            },
          ]}
        >
          <Text style={{ color: colors.caution, fontSize: 20, fontWeight: '600' }}>›</Text>
        </Animated.View>
      </TouchableOpacity>
      {error && (
        <Text style={[
          styles.errorText,
          { color: colors.danger, fontFamily: 'Manrope_400Regular', fontSize: 12, fontWeight: '400', marginTop: spacing[1] }
        ]}>
          {error}
        </Text>
      )}
      {helperText && !error && (
        <Text style={[
          styles.helperText,
          { color: colors.textMuted, fontFamily: 'Manrope_400Regular', fontSize: 12, fontWeight: '400', marginTop: spacing[1] }
        ]}>
          {helperText}
        </Text>
      )}

      <Modal
        visible={isOpen}
        transparent
        animationType="fade"
        onRequestClose={closeDropdown}
      >
        <TouchableOpacity onPress={closeDropdown} style={styles.modalOverlay} activeOpacity={1}>
          <Animated.View
            style={[
              styles.dropdownContainer,
              {
                opacity,
                transform: [{ translateY }],
                maxHeight,
                width: SCREEN_WIDTH - 32,
                backgroundColor: colors.surface,
                borderRadius: radius.xl,
                borderWidth: 1,
                borderColor: colors.border,
                ...elevation.level4,
                overflow: 'hidden',
              },
              dropdownStyle,
            ]}
          >
            {searchable && (
              <View style={styles.searchContainer}>
                <TextInput
                  style={[
                    styles.searchInput,
                    {
                      backgroundColor: colors.background,
                      borderWidth: 1,
                      borderColor: colors.border,
                      borderRadius: radius.md,
                      paddingHorizontal: spacing[3],
                      paddingVertical: spacing[2],
                      color: colors.text,
                      fontFamily: 'Manrope_400Regular',
                      fontSize: 16,
                      fontWeight: '400',
                    },
                  ]}
                  placeholder="Search..."
                  placeholderTextColor={colors.textMuted}
                  value={searchText}
                  onChangeText={setSearchText}
                  autoFocus
                  onSubmitEditing={Keyboard.dismiss}
                />
              </View>
            )}
            <FlatList
              data={filteredOptions}
              keyExtractor={(item) => item.value}
              renderItem={({ item }) => {
                const isSelected = item.value === value;
                return (
                  <TouchableOpacity
                    style={[
                      styles.item,
                      {
                        paddingHorizontal: spacing[4],
                        paddingVertical: spacing[3],
                        backgroundColor: isSelected ? colors.caution + '15' : 'transparent',
                        borderBottomWidth: 1,
                        borderBottomColor: colors.border,
                        flexDirection: 'row',
                        alignItems: 'center',
                        ...(itemStyle || {}),
                      },
                    ]}
                    onPress={() => handleSelect(item)}
                    disabled={item.disabled}
                    activeOpacity={0.7}
                  >
                    {item.icon && <View style={styles.itemIcon}>{item.icon}</View>}
                    <Text style={[
                      styles.itemText,
                      {
                        color: item.disabled ? colors.textMuted : isSelected ? colors.brand : colors.text,
                        fontFamily: isSelected ? 'Manrope_600SemiBold' : 'Manrope_400Regular',
                        fontSize: 16,
                        fontWeight: isSelected ? '600' : '400',
                        flex: 1,
                        marginLeft: item.icon ? spacing[3] : 0,
                      },
                    ]}>
                      {item.label}
                    </Text>
                    {isSelected && (
                      <Text style={{ color: colors.caution, fontSize: 20, fontWeight: '600' }}>✓</Text>
                    )}
                  </TouchableOpacity>
                );
              }}
              ItemSeparatorComponent={() => <View style={styles.separator} />}
              ListEmptyComponent={
                <View style={styles.emptyContainer}>
                  <Text style={[
                    styles.emptyText,
                    { color: colors.textMuted, fontFamily: 'Manrope_400Regular', fontSize: 16, fontWeight: '400' }
                  ]}>
                    No options found
                  </Text>
                </View>
              }
            />
          </Animated.View>
        </TouchableOpacity>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: '100%',
  },
  label: {
    marginBottom: 8,
  },
  trigger: {
    minHeight: 52,
  },
  triggerText: {
    includeFontPadding: false,
  },
  chevron: {
    marginLeft: 12,
  },
  errorText: {
    marginTop: 6,
  },
  helperText: {
    marginTop: 6,
  },
  modalOverlay: {
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: 16,
  },
  dropdownContainer: {
    maxHeight: 300,
  },
  searchContainer: {
    padding: 16,
    paddingBottom: 8,
  },
  searchInput: {
    height: 44,
  },
  item: {
    minHeight: 52,
  },
  itemIcon: {
    width: 24,
    height: 24,
    justifyContent: 'center',
    alignItems: 'center',
  },
  itemText: {
    includeFontPadding: false,
  },
  separator: {
    height: 0,
  },
  emptyContainer: {
    padding: 32,
    alignItems: 'center',
  },
  emptyText: {
    includeFontPadding: false,
  },
});

export const VehicleTypeDropdown = ({
  value,
  onChange,
  disabled = false,
  style,
}: {
  value?: string;
  onChange: (value: string) => void;
  disabled?: boolean;
  style?: any;
}) => {
  const { colors } = useTheme();

  const vehicleTypes = [
    { label: 'JCB / Backhoe Loader', value: 'jcb', icon: '🚜' },
    { label: 'Excavator', value: 'excavator', icon: '🛠️' },
    { label: 'Crane', value: 'crane', icon: '🏗️' },
    { label: 'Tipper Truck', value: 'tipper', icon: '🚛' },
    { label: 'Tractor', value: 'tractor', icon: '🚜' },
    { label: 'Lorry / Truck', value: 'lorry', icon: '🚚' },
  ] as const;

  return (
    <Dropdown
      options={vehicleTypes.map(v => ({ ...v, icon: <Text style={{ fontSize: 20 }}>{v.icon}</Text> }))}
      value={value}
      onChange={(val) => onChange(val)}
      placeholder="Select vehicle type"
      label="Vehicle Type"
      searchable
      disabled={disabled}
      style={style}
    />
  );
};

export const LocationDropdown = ({
  value,
  onChange,
  disabled = false,
  recentLocations = [],
  style,
}: {
  value?: string;
  onChange: (value: string) => void;
  disabled?: boolean;
  recentLocations?: string[];
  style?: any;
}) => {
  const { colors } = useTheme();

  const options = recentLocations.map((loc, i) => ({
    label: loc,
    value: loc,
    icon: <Text style={{ fontSize: 18 }}>📍</Text>,
  }));

  return (
    <Dropdown
      options={options}
      value={value}
      onChange={(val) => onChange(val)}
      placeholder="Where do you need the vehicle?"
      label="Pickup Location"
      searchable
      disabled={disabled}
      style={style}
    />
  );
};