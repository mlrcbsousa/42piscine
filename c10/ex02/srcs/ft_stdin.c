#include "ft.h"

void	ft_stdin(void)
{
	char	c;

	while (read(STDIN, &c, 1))
		;
}
