import { useLanguage } from "@/lib/i18n/LanguageProvider";
import { FontAwesome6 } from "@expo/vector-icons";
import React, { useCallback, useEffect, useRef, useState } from "react";
import { TextInput, TouchableOpacity, View } from "react-native";

interface SearchInputProps {
  value: string;
  onSearchChange: (search: string) => void;
  placeholder?: string;
}

const DEBOUNCE_DELAY = 300;

export function SearchInput({
  value,
  onSearchChange,
  placeholder,
}: SearchInputProps) {
  const { t } = useLanguage();
  const [localValue, setLocalValue] = useState(value);
  const [isFocused, setIsFocused] = useState(false);

  const textColor = "black";
  const colorScheme = "light";
  const inputRef = useRef<TextInput>(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      if (localValue !== value) onSearchChange(localValue);
    }, DEBOUNCE_DELAY);

    return () => clearTimeout(timer);
  }, [localValue, value, onSearchChange]);

  const handleFocus = useCallback(() => {
    setIsFocused(true);
  }, []);

  const handleBlur = useCallback(() => {
    setIsFocused(false);
  }, []);

  const handleClear = useCallback(() => {
    setLocalValue("");
    onSearchChange("");
    inputRef.current?.focus();
  }, [onSearchChange]);

  const handleContainerPress = useCallback(() => {
    inputRef.current?.focus();
  }, []);

  // Clean, professional styling
  const getBorderColor = () => {
    if (isFocused) return "#3B82F6";
    return colorScheme === "dark" ? "#374151" : "#E5E7EB";
  };

  const getBackgroundColor = () => {
    return colorScheme === "dark" ? "#1F2937" : "#FFFFFF";
  };

  const getIconColor = () => {
    if (isFocused) return "#3B82F6";
    return colorScheme === "dark" ? "#9CA3AF" : "#6B7280";
  };

  return (
    <View className="mx-4 mb-4">
      <TouchableOpacity activeOpacity={1} onPress={handleContainerPress}>
        <View
          className="flex-row items-center rounded-lg px-4 py-1 border"
          style={{
            borderColor: getBorderColor(),
            backgroundColor: getBackgroundColor(),
          }}
        >
          {/* Search Icon */}
          <FontAwesome6
            name="magnifying-glass"
            size={16}
            color={getIconColor()}
          />

          {/* Input Field */}
          <TextInput
            ref={inputRef}
            className="flex-1 text-base ml-3"
            style={{
              color: textColor,
              fontWeight: "400",
            }}
            value={localValue}
            onChangeText={setLocalValue}
            onFocus={handleFocus}
            onBlur={handleBlur}
            placeholder={placeholder || t("discover.searchPlaceholder")}
            placeholderTextColor={
              colorScheme === "dark" ? "#6B7280" : "#9CA3AF"
            }
            returnKeyType="search"
            autoCapitalize="none"
            autoCorrect={false}
            selectionColor="#3B82F6"
            cursorColor="#3B82F6"
          />

          {/* Clear Button */}
          {localValue.length > 0 && (
            <TouchableOpacity
              className={`w-6 h-6 rounded-full items-center justify-center ml-2 ${
                colorScheme === "dark" ? "bg-gray-700" : "bg-gray-100"
              }`}
              onPress={handleClear}
              activeOpacity={0.7}
            >
              <FontAwesome6
                name="xmark"
                size={10}
                color={colorScheme === "dark" ? "#D1D5DB" : "#6B7280"}
              />
            </TouchableOpacity>
          )}
        </View>
      </TouchableOpacity>
    </View>
  );
}
