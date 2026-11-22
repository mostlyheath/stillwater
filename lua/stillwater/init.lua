local M = {}

local defaults = {
  italic_comments = false,
  transparent = false,
}

M.options = vim.deepcopy(defaults)

function M.setup(options)
  M.options = vim.tbl_deep_extend("force", vim.deepcopy(defaults), options or {})
end

function M.load(mode)
  local light = mode == "light"
  local colors = require(light and "stillwater.palette_light" or "stillwater.palette")

  if vim.g.colors_name then
    vim.cmd.highlight("clear")
  end
  -- Clear the old name so a background change does not reload it.
  vim.g.colors_name = nil
  vim.o.background = light and "light" or "dark"
  vim.o.termguicolors = true
  vim.g.colors_name = light and "stillwater-light" or "stillwater"
  for group, spec in pairs(require("stillwater.highlights")(colors, M.options)) do
    vim.api.nvim_set_hl(0, group, spec)
  end
  for index = 0, 15 do
    vim.g["terminal_color_" .. index] = colors.ansi[index + 1]
  end
end

return M
