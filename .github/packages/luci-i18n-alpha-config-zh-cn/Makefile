include $(TOPDIR)/rules.mk

PKG_NAME:=luci-i18n-alpha-config-zh-cn
PKG_VERSION:=27.289.47563
PKG_RELEASE:=1
PKG_LICENSE:=Apache-2.0
PKGARCH:=all

include $(INCLUDE_DIR)/package.mk

# No upstream source: the reviewed lmo ships in ./files.
define Build/Prepare
	mkdir -p $(PKG_BUILD_DIR)
endef

define Build/Compile
endef

define Package/$(PKG_NAME)
  SECTION:=luci
  CATEGORY:=LuCI
  TITLE:=alpha-config Simplified Chinese translation
  DEPENDS:=+luci-app-alpha-config
  PKGARCH:=all
endef

define Package/$(PKG_NAME)/install
	$(INSTALL_DIR) $(1)/usr/lib/lua/luci/i18n
	$(INSTALL_DATA) ./files/alpha-config.zh-cn.lmo $(1)/usr/lib/lua/luci/i18n/
endef

$(eval $(call BuildPackage,$(PKG_NAME)))
