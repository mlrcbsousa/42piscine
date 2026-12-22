#include "ft.h"

int		main(int argc, char **argv)
{
	t_app	self;

	if (argc == 1)
	{
		ft_stdin();
		return (0);
	}
	self = (t_app) { *argv++, false };
	while (*argv)
		ft_display_file(&self, *argv++);
	return (self.error);
}
