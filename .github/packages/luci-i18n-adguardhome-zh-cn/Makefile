include $(TOPDIR)/rules.mk

PKG_NAME:=luci-i18n-adguardhome-zh-cn
PKG_VERSION:=260424.18022
PKG_RELEASE:=1
PKG_LICENSE:=Apache-2.0
PKGARCH:=all

include $(INCLUDE_DIR)/package.mk

# No upstream source: the reviewed lmo from the JaneCCP v1.19.1 release ships
# in ./files and is installed under the app's i18n domain (AdGuardHome).
define Build/Prepare
	mkdir -p $(PKG_BUILD_DIR)
endef

define Build/Compile
endef

define Package/$(PKG_NAME)
  SECTION:=luci
  CATEGORY:=LuCI
  TITLE:=AdGuard Home Simplified Chinese translation (JaneCCP)
  DEPENDS:=+luci-app-adguardhome
  PKGARCH:=all
endef

define Package/$(PKG_NAME)/install
	$(INSTALL_DIR) $(1)/usr/lib/lua/luci/i18n
	$(INSTALL_DATA) ./files/AdGuardHome.zh-cn.lmo $(1)/usr/lib/lua/luci/i18n/
endef

$(eval $(call BuildPackage,$(PKG_NAME)))
