#include "ft.h"

void	ft_puterr(char *err)
{
	while (*err)
		write(STDERR, err++, 1);
}
